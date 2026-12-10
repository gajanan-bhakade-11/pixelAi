import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/User.js';
import CreditTransaction from '../models/CreditTransaction.js';
import { INITIAL_FREE_CREDITS } from './constants.js';

export function configurePassport() {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    console.warn('Google OAuth credentials not set; Google strategy not initialized.');
    return;
  }

  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL,
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const googleId = profile.id;
          const email = profile.emails?.[0]?.value?.toLowerCase();
          const name = profile.displayName || 'PixelAI User';
          const avatar = profile.photos?.[0]?.value || '';

          if (!email) {
            return done(new Error('Google account has no email address.'), null);
          }

          let user = await User.findOne({ googleId });

          if (!user) {
            user = await User.create({
              googleId,
              email,
              name,
              avatar,
              credits: INITIAL_FREE_CREDITS,
            });

            await CreditTransaction.create({
              userId: user._id,
              type: 'credit',
              amount: INITIAL_FREE_CREDITS,
              balanceAfter: INITIAL_FREE_CREDITS,
              referenceId: `welcome_${user._id}`,
              description: 'Welcome bonus credits on sign up',
            });
          } else {
            // Keep profile info fresh without touching credits
            user.name = name;
            user.avatar = avatar;
            await user.save();
          }

          return done(null, user);
        } catch (err) {
          return done(err, null);
        }
      }
    )
  );
}
