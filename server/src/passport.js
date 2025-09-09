const passport = require('passport');
const FacebookStrategy = require('passport-facebook').Strategy;
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (err) {
    done(err);
  }
});

const hasFacebookCreds = Boolean(process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET);
if (!hasFacebookCreds) {
  // eslint-disable-next-line no-console
  console.warn('Facebook OAuth not configured. Set FACEBOOK_APP_ID and FACEBOOK_APP_SECRET to enable.');
} else {
  passport.use(
    new FacebookStrategy(
      {
        clientID: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: `${process.env.BASE_URL || 'http://localhost:4000'}/auth/facebook/callback`,
        profileFields: ['id', 'displayName', 'photos', 'email'],
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;

          let user = await prisma.user.findFirst({ where: { OR: [{ email }, { accounts: { some: { provider: 'facebook', providerAccountId: profile.id } } }] } });

          if (!user) {
            user = await prisma.user.create({
              data: {
                email,
                name: profile.displayName || null,
                image: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
                accounts: {
                  create: {
                    provider: 'facebook',
                    providerAccountId: profile.id,
                    accessToken,
                    refreshToken: refreshToken || null,
                  },
                },
              },
            });
          } else {
            await prisma.account.upsert({
              where: {
                provider_providerAccountId: { provider: 'facebook', providerAccountId: profile.id },
              },
              update: { accessToken, refreshToken: refreshToken || null },
              create: {
                provider: 'facebook',
                providerAccountId: profile.id,
                userId: user.id,
                accessToken,
                refreshToken: refreshToken || null,
              },
            });
          }

          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );
}

module.exports = passport;
