import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/User';
import { config } from 'dotenv';
config();
passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            callbackURL: 'http://localhost:3100/api/v1/auth/google/callback',
        },
        async (accessToken, refreshToken, profile, done) => {
            console.log(accessToken);
            const existingUser = await User.findOne({ googleId: profile.id });
            if (existingUser) return done(null, existingUser);

            const user = await User.create({
                googleId: profile.id,
                email: profile.emails?.[0].value,
                name: profile.displayName,
            });
            done(null, user);
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user);
});

passport.deserializeUser((obj:any, done) => {
    done(null, obj);
});