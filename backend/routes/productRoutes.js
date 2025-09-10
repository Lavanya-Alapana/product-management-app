const {
  addProduct,
  getProduct,
  deleteProduct,
  updateProduct,
} = require("../controllers/productController");
const {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
} = require("../src/validators/productValidator");
const {
  validateBody,
  validateParams,
  validateQuery,
} = require("../src/middlewares/validation");
const { listQuerySchema } = require("../src/validators/commonValidator");
const express = require("express");
const router = express.Router();

router.post("/", validateBody(createProductSchema), addProduct);
router.get("/", validateQuery(listQuerySchema), getProduct);
router.delete("/:id", validateParams(productIdSchema), deleteProduct);
router.put(
  "/:id",
  validateParams(productIdSchema),
  validateBody(updateProductSchema),
  updateProduct
);

module.exports = router;
