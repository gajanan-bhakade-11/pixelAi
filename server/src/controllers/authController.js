import { signToken, getCookieOptions } from '../utils/jwt.js';

export function googleCallback(req, res) {
  const token = signToken(req.user._id);
  res.cookie('token', token, getCookieOptions());
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(`${clientUrl}/dashboard`);
}

export function getMe(req, res) {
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

export function logout(_req, res) {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie('token', {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
  });
  res.status(200).json({ success: true, message: 'Logged out successfully' });
}
