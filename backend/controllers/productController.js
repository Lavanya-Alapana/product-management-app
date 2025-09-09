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
  const result = await productService.listProducts(req.query);
  if (result.products.length === 0) {
    return successResponse(res, 200, "No products found", {
      products: [],
      pagination: result.pagination,
    });
  }
  return successResponse(res, 200, "Products fetched successfully", {
    products: result.products,
    pagination: result.pagination,
  });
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
