import { Router } from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import {
  getPlans,
  createOrder,
  verifyPayment,
  handleWebhook,
  getPaymentHistory,
} from '../controllers/paymentController.js';

const router = Router();

router.get('/plans', getPlans);
router.post('/webhook', handleWebhook);

router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.get('/history', protect, getPaymentHistory);

export default router;
