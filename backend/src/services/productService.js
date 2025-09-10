const Product = require("../../models/product");
const { ApiError } = require("../utils/ApiResponse");

async function createProduct(payload) {
  const created = await Product.create(payload);
  return created;
}

async function listProducts(query = {}) {
  const { search = "", category = "" } = query;

  const filter = {};
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }
  if (category) {
    filter.category = { $regex: category, $options: "i" };
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });
  return products;
}

async function deleteProductById(id) {
  const removed = await Product.findByIdAndDelete(id);
  if (!removed) {
    throw new ApiError(404, "Product not found");
  }
  return removed;
}

async function updateProductById(id, update) {
  const updated = await Product.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    throw new ApiError(404, "Product not found");
  }
  return updated;
}

module.exports = {
  createProduct,
  listProducts,
  deleteProductById,
  updateProductById,
};
