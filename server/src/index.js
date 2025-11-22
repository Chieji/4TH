const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const session = require('cookie-session');
const passport = require('passport');
const bodyParser = require('body-parser');
dotenv.config({ path: __dirname + '/../.env' });

const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(bodyParser.json());
app.use(
  session({
    name: 'session',
    secret: process.env.SESSION_SECRET || 'dev-secret',
    httpOnly: true,
    sameSite: 'lax',
  })
);
app.use(passport.initialize());
app.use(passport.session());

require('./passport');
app.use('/auth', require('./routes/auth'));
app.use('/api', require('./routes/schedule'));

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
