const logger = require("../utils/logger");

function requestLogger(req, res, next) {
  const startTime = Date.now();
  const { method, url, ip, headers } = req;

  logger.info("Incoming request", {
    method,
    url,
    ip,
    userAgent: headers["user-agent"],
    timestamp: new Date().toISOString(),
  });

  const originalEnd = res.end;
  res.end = function (chunk, encoding) {
    const duration = Date.now() - startTime;
    const { statusCode } = res;

    logger.info("Request completed", {
      method,
      url,
      statusCode,
      duration: `${duration}ms`,
      ip,
      timestamp: new Date().toISOString(),
    });

    originalEnd.call(this, chunk, encoding);
  };

  next();
}

module.exports = { requestLogger };
