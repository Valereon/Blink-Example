// Attaches a high-resolution start time and logs duration on finish.
module.exports.requestTimer = (req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const end = process.hrtime.bigint();
    const ms = Number(end - start) / 1_000_000;
    if (ms > 500) {
      console.warn(`[SLOW] ${req.method} ${req.originalUrl} ${ms.toFixed(1)}ms`);
    } else {
      console.log(`${req.method} ${req.originalUrl} ${ms.toFixed(1)}ms`);
    }
  });
  next();
};
