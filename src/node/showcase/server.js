// Entry point for the semi-complex showcase app
// Demonstrates: modular routing, services, middleware, static assets, HTML/CSS/JS interactions

const path = require('path');
const express = require('express');
const morgan = require('morgan');
const compression = require('compression');

// Custom middleware
const { requestTimer } = require('./middleware/requestTimer');
const { errorHandler, notFound } = require('./middleware/errorHandlers');

// Routers
const apiRouter = require('./routes/api');

const app = express();

// Basic config
const PORT = process.env.PORT || 4000;

// View layer: we keep it simple with a single index.html in /public served statically.
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(requestTimer);

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// API routes namespace
app.use('/api', apiRouter);

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => console.log(`[showcase] Listening on http://localhost:${PORT}`));
}

module.exports = app; // export for potential future tests
