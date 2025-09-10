const { ApiError } = require("../utils/ApiResponse");
const logger = require("../utils/logger");

function validateRequest(schema, property = "body") {
  return function (req, res, next) {
    const data = req[property];

    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      const errorMessages = error.details.map((detail) => ({
        field: detail.path.join("."),
        message: detail.message,
      }));

      logger.warn("Validation failed", {
        url: req.url,
        method: req.method,
        errors: errorMessages,
        ip: req.ip,
      });

      throw new ApiError(400, "Validation failed", {
        errors: errorMessages,
      });
    }

    // Replace the original data with validated and sanitized data
    req[property] = value;
    next();
  };
}

function validateParams(schema) {
  return validateRequest(schema, "params");
}

function validateQuery(schema) {
  return validateRequest(schema, "query");
}

function validateBody(schema) {
  return validateRequest(schema, "body");
}

module.exports = {
  validateRequest,
  validateParams,
  validateQuery,
  validateBody,
};
