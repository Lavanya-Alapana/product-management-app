const { ApiError } = require("../utils/ApiResponse");
const logger = require("../utils/logger");

function globalErrorHandler(err, req, res, next) {
  logger.error("Error occurred", {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get("User-Agent"),
    timestamp: new Date().toISOString(),
  });

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      details: err.details,
    });
  }

  return res.status(500).json({
    success: false,
    message: err?.message || "Internal Server Error",
  });
}

module.exports = { globalErrorHandler };
