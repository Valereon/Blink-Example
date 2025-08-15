// 404 handler
module.exports.notFound = (req, res, next) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
};

// General error handler
module.exports.errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('[error]', err);
  if (res.headersSent) return;
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
};
