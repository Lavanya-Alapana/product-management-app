const Joi = require("joi");
const { objectIdSchema } = require("./commonValidator");

const createProductSchema = Joi.object({
  name: Joi.string().trim().min(1).max(120).required().messages({
    "string.empty": "Product name is required",
    "string.min": "Product name must be at least 1 character long",
    "string.max": "Product name cannot exceed 120 characters",
    "any.required": "Product name is required",
  }),
  price: Joi.number()
    .positive()
    .precision(2)
    .max(999999.99)
    .required()
    .messages({
      "number.base": "Price must be a valid number",
      "number.positive": "Price must be a positive number",
      "number.max": "Price cannot exceed 999,999.99",
      "any.required": "Price is required",
    }),
  description: Joi.string().trim().min(10).max(500).required().messages({
    "string.empty": "Product description is required",
    "string.min": "Product description must be at least 10 characters long",
    "string.max": "Product description cannot exceed 500 characters",
    "any.required": "Product description is required",
  }),
  category: Joi.string().trim().min(2).max(80).required().messages({
    "string.empty": "Product category is required",
    "string.min": "Product category must be at least 2 characters long",
    "string.max": "Product category cannot exceed 80 characters",
    "any.required": "Product category is required",
  }),
});

const updateProductSchema = Joi.object({
  name: Joi.string().trim().min(1).max(120).optional().messages({
    "string.empty": "Product name cannot be empty",
    "string.min": "Product name must be at least 1 character long",
    "string.max": "Product name cannot exceed 120 characters",
  }),
  price: Joi.number()
    .positive()
    .precision(2)
    .max(999999.99)
    .optional()
    .messages({
      "number.base": "Price must be a valid number",
      "number.positive": "Price must be a positive number",
      "number.max": "Price cannot exceed 999,999.99",
    }),
  description: Joi.string().trim().min(10).max(500).optional().messages({
    "string.empty": "Product description cannot be empty",
    "string.min": "Product description must be at least 10 characters long",
    "string.max": "Product description cannot exceed 500 characters",
  }),
  category: Joi.string().trim().min(2).max(80).optional().messages({
    "string.empty": "Product category cannot be empty",
    "string.min": "Product category must be at least 2 characters long",
    "string.max": "Product category cannot exceed 80 characters",
  }),
})
  .min(1)
  .messages({
    "object.min": "At least one field must be provided for update",
  });

const productIdSchema = Joi.object({
  id: objectIdSchema,
});

module.exports = {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
};
