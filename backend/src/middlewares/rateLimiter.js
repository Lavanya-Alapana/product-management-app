const { ApiError } = require("../utils/ApiResponse");
const logger = require("../utils/logger");

const requestCounts = new Map();

function rateLimiter(options = {}) {
  const {
    windowMs = 15 * 60 * 1000,
    maxRequests = 100,
    message = "Too many requests from this IP, please try again later",
  } = options;

  return (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const windowStart = now - windowMs;

    if (requestCounts.has(ip)) {
      const requests = requestCounts
        .get(ip)
        .filter((time) => time > windowStart);
      requestCounts.set(ip, requests);
    } else {
      requestCounts.set(ip, []);
    }

    const currentRequests = requestCounts.get(ip);

    if (currentRequests.length >= maxRequests) {
      logger.warn("Rate limit exceeded", {
        ip,
        requests: currentRequests.length,
        maxRequests,
        windowMs,
        url: req.url,
        method: req.method,
      });

      throw new ApiError(429, message, {
        retryAfter: Math.ceil(windowMs / 1000),
      });
    }

    currentRequests.push(now);
    requestCounts.set(ip, currentRequests);

    res.set({
      "X-RateLimit-Limit": maxRequests,
      "X-RateLimit-Remaining": Math.max(
        0,
        maxRequests - currentRequests.length
      ),
      "X-RateLimit-Reset": new Date(now + windowMs).toISOString(),
    });

    next();
  };
}

module.exports = { rateLimiter };
