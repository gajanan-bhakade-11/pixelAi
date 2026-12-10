import { Router } from 'express';
import {
  getProfile,
  getCredits,
  getStats,
  getCreditHistory,
} from '../controllers/userController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(protect);

router.get('/profile', getProfile);
router.get('/credits', getCredits);
router.get('/stats', getStats);
router.get('/credit-history', getCreditHistory);

export default router;
