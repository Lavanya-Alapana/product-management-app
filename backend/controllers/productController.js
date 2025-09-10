const { asyncHandler } = require("../src/utils/asyncHandler");
const { successResponse } = require("../src/utils/ApiResponse");
const productService = require("../src/services/productService");

const addProduct = asyncHandler(async (req, res) => {
  const { name, price, description, category } = req.body;
  const newProduct = await productService.createProduct({
    name,
    price,
    description,
    category,
  });
  return successResponse(res, 201, "Product created successfully", {
    product: newProduct,
  });
});

const getProduct = asyncHandler(async (req, res) => {
  const products = await productService.listProducts(req.query);
  const message = products.length === 0 ? "No products found" : "Products fetched successfully";
  return successResponse(res, 200, message, { products });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const removed = await productService.deleteProductById(id);
  return successResponse(res, 200, "Product deleted successfully", { removed });
});

const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updatedProduct = await productService.updateProductById(id, req.body);
  return successResponse(res, 200, "Product updated successfully", {
    product: updatedProduct,
  });
});

module.exports = { addProduct, getProduct, deleteProduct, updateProduct };
