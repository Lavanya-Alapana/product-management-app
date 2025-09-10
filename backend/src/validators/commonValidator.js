const Joi = require("joi");

const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1).messages({
    "number.base": "Page must be a valid number",
    "number.integer": "Page must be an integer",
    "number.min": "Page must be at least 1",
  }),
  limit: Joi.number().integer().min(1).max(100).default(10).messages({
    "number.base": "Limit must be a valid number",
    "number.integer": "Limit must be an integer",
    "number.min": "Limit must be at least 1",
    "number.max": "Limit cannot exceed 100",
  }),
});

const searchSchema = Joi.object({
  search: Joi.string().trim().min(1).max(100).optional().messages({
    "string.min": "Search term must be at least 1 character long",
    "string.max": "Search term cannot exceed 100 characters",
  }),
  category: Joi.string().trim().min(1).max(80).optional().messages({
    "string.min": "Category filter must be at least 1 character long",
    "string.max": "Category filter cannot exceed 80 characters",
  }),
});

const sortSchema = Joi.object({
  sortBy: Joi.string()
    .valid("name", "price", "category", "createdAt", "updatedAt")
    .default("createdAt")
    .messages({
      "any.only":
        "Sort field must be one of: name, price, category, createdAt, updatedAt",
    }),
  sortOrder: Joi.string().valid("asc", "desc").default("desc").messages({
    "any.only": "Sort order must be either 'asc' or 'desc'",
  }),
});

const listQuerySchema = paginationSchema
  .concat(searchSchema)
  .concat(sortSchema);

const objectIdSchema = Joi.string()
  .pattern(/^[0-9a-fA-F]{24}$/)
  .required()
  .messages({
    "string.pattern.base": "Invalid ID format",
    "any.required": "ID is required",
  });

const idParamSchema = Joi.object({
  id: objectIdSchema,
});

module.exports = {
  paginationSchema,
  searchSchema,
  sortSchema,
  listQuerySchema,
  objectIdSchema,
  idParamSchema,
};
