import { Router } from 'express';
import passport from 'passport';
import { googleCallback, getMe, logout } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.get(
  '/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false,
  })
);

router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${process.env.CLIENT_URL || 'http://localhost:5173'}/?auth=failed`,
  }),
  googleCallback
);

router.get('/me', protect, getMe);
router.post('/logout', logout);

export default router;
