import Image from '../models/Image.js';
import CreditTransaction from '../models/CreditTransaction.js';

export function getProfile(req, res) {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      credits: req.user.credits,
      createdAt: req.user.createdAt,
    },
  });
}

export function getCredits(req, res) {
  res.status(200).json({
    success: true,
    credits: req.user.credits,
  });
}

export async function getStats(req, res, next) {
  try {
    const userId = req.user._id;

    const [imagesProcessed, debitAgg] = await Promise.all([
      Image.countDocuments({ userId, status: 'completed' }),
      CreditTransaction.aggregate([
        { $match: { userId, type: 'debit' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
    ]);

    const creditsUsed = debitAgg[0]?.total || 0;

    res.status(200).json({
      success: true,
      stats: {
        availableCredits: req.user.credits,
        imagesProcessed,
        creditsUsed,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getCreditHistory(req, res, next) {
  try {
    const transactions = await CreditTransaction.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      transactions,
    });
  } catch (err) {
    next(err);
  }
}
