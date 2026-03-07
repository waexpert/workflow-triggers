import createError from 'http-errors';
import express from 'express';
import 'express-async-errors';
import cors from 'cors';

import appConfig from './config/app.js';
import corsOptions from './config/cors-options.js';
import morgan from './helpers/morgan.js';
import * as Sentry from './helpers/sentry.ee.js';
import assetsHandler from './helpers/assets-handler.js';
import webUIHandler from './helpers/web-ui-handler.js';
import errorHandler from './helpers/error-handler.js';
import './config/orm.js';
import {
  createBullBoardHandler,
  serverAdapter,
} from '@/helpers/create-bull-board-handler.js';
import injectBullBoardHandler from '@/helpers/inject-bull-board-handler.js';
import router from '@/routes/index.js';
import configurePassport from '@/helpers/passport.js';

createBullBoardHandler(serverAdapter);

const app = express();

Sentry.init(app);

Sentry.attachRequestHandler(app);
Sentry.attachTracingHandler(app);

injectBullBoardHandler(app, serverAdapter);

assetsHandler(app);

app.use(morgan);

app.use(
  express.json({
    limit: appConfig.requestBodySizeLimit,
    verify(req, res, buf) {
      req.rawBody = buf;
    },
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: appConfig.requestBodySizeLimit,
    verify(req, res, buf) {
      req.rawBody = buf;
    },
  })
);

app.use(cors(corsOptions));

configurePassport(app);

app.use('/', router);
app.get('/sso/auto-login', async (req, res) => {
  try {
    // Read the shared cookie Project 1 set
    const ssoToken = req.cookies.sso_token;

    if (!ssoToken) {
      return res.redirect('/login?error=no_sso_token');
    }

    // Verify using shared secret
    const decoded = jwt.verify(ssoToken, process.env.SSO_SECRET);

    // Find user in Project 2's OWN database by email
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [decoded.email]
    );

    if (!result.rows.length) {
      return res.redirect('/login?error=user_not_found');
    }

    const user = result.rows[0];

    // Generate Project 2's own token (same way Project 2 normally does it)
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    // Send token to frontend via a redirect with token in URL fragment
    // Fragment (#) is never sent to server — safer than query param
    res.redirect(`/sso/callback#token=${token}`);

  } catch (err) {
    console.error('SSO Error:', err);
    res.redirect('/login?error=invalid_token');
  }
});

webUIHandler(app);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

Sentry.attachErrorHandler(app);

app.use(errorHandler);

export default app;
