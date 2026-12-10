import User from '../models/User.js';
import Payment from '../models/Payment.js';
import CreditTransaction from '../models/CreditTransaction.js';
import { CREDIT_PACKAGES } from '../config/constants.js';
import {
  createRazorpayOrder,
  verifyPaymentSignature,
  verifyWebhookSignature,
  fetchRazorpayPayment,
} from '../services/razorpay.service.js';

async function finalizeSuccessfulPayment(razorpayOrderId, razorpayPaymentId) {
  // Atomically transition from pending/failed -> paid so credits can only be added once
  const payment = await Payment.findOneAndUpdate(
    { razorpayOrderId, status: { $ne: 'paid' } },
    {
      $set: {
        status: 'paid',
        razorpayPaymentId,
        paidAt: new Date(),
      },
    },
    { new: true }
  );

  if (!payment) {
    // Already paid or order does not exist
    const existing = await Payment.findOne({ razorpayOrderId });
    return { alreadyProcessed: true, payment: existing };
  }

  const updatedUser = await User.findByIdAndUpdate(
    payment.userId,
    { $inc: { credits: payment.credits } },
    { new: true }
  );

  await CreditTransaction.create({
    userId: payment.userId,
    type: 'credit',
    amount: payment.credits,
    balanceAfter: updatedUser.credits,
    referenceId: `pay_${payment._id}`,
    description: `Purchased ${payment.packageName} (${payment.credits} credits)`,
  });

  return {
    alreadyProcessed: false,
    payment,
    credits: updatedUser.credits,
  };
}

export function getPlans(_req, res) {
  res.status(200).json({
    success: true,
    plans: Object.values(CREDIT_PACKAGES),
  });
}

export async function createOrder(req, res, next) {
  try {
    const { packageId } = req.body;
    const pkg = CREDIT_PACKAGES[packageId];
    if (!pkg) {
      return res.status(400).json({ success: false, message: 'Invalid credit package.' });
    }

    const receipt = `rcpt_${req.user._id}_${Date.now()}`.slice(0, 40);
    const order = await createRazorpayOrder(pkg.amountInPaise, receipt);

    await Payment.create({
      userId: req.user._id,
      packageId: pkg.id,
      packageName: pkg.name,
      razorpayOrderId: order.id,
      amount: pkg.amountInPaise,
      currency: order.currency || 'INR',
      credits: pkg.credits,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
        packageName: pkg.name,
        credits: pkg.credits,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function verifyPayment(req, res, next) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing payment verification fields.' });
    }

    const paymentRecord = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
      userId: req.user._id,
    });

    if (!paymentRecord) {
      return res.status(404).json({ success: false, message: 'Payment order not found.' });
    }

    const isValidSig = verifyPaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValidSig) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature.' });
    }

    const rzpPayment = await fetchRazorpayPayment(razorpay_payment_id);
    if (
      rzpPayment.status !== 'captured' ||
      rzpPayment.order_id !== razorpay_order_id ||
      rzpPayment.amount !== paymentRecord.amount ||
      rzpPayment.currency !== paymentRecord.currency
    ) {
      return res.status(400).json({
        success: false,
        message: 'Payment capture or amount verification failed.',
      });
    }

    const result = await finalizeSuccessfulPayment(razorpay_order_id, razorpay_payment_id);

    res.status(200).json({
      success: true,
      alreadyProcessed: result.alreadyProcessed,
      credits: result.credits ?? req.user.credits,
      payment: result.payment,
    });
  } catch (err) {
    next(err);
  }
}

export async function handleWebhook(req, res, next) {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const rawBody = req.rawBody;

    if (!rawBody || !verifyWebhookSignature(rawBody, signature)) {
      return res.status(400).json({ success: false, message: 'Invalid webhook signature.' });
    }

    const event = req.body?.event;
    const paymentEntity = req.body?.payload?.payment?.entity;

    if (event === 'payment.captured' && paymentEntity?.order_id && paymentEntity?.id) {
      await finalizeSuccessfulPayment(paymentEntity.order_id, paymentEntity.id);
    } else if (event === 'payment.failed' && paymentEntity?.order_id) {
      await Payment.findOneAndUpdate(
        { razorpayOrderId: paymentEntity.order_id, status: 'pending' },
        { $set: { status: 'failed', razorpayPaymentId: paymentEntity.id || undefined } }
      );
    }

    res.status(200).json({ received: true });
  } catch (err) {
    next(err);
  }
}

export async function getPaymentHistory(req, res, next) {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(30);

    res.status(200).json({
      success: true,
      payments,
    });
  } catch (err) {
    next(err);
  }
}
