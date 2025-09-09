const Product = require("../../models/product");
const { ApiError } = require("../utils/ApiResponse");

async function createProduct(payload) {
  const created = await Product.create(payload);
  return created;
}

async function listProducts(query = {}) {
  const {
    page = 1,
    limit = 10,
    search = "",
    category = "",
    sortBy = "createdAt",
    sortOrder = "desc",
  } = query;

  const filter = {};
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }
  if (category) {
    filter.category = { $regex: category, $options: "i" };
  }

  const sort = {};
  sort[sortBy] = sortOrder === "asc" ? 1 : -1;

  const skip = (page - 1) * limit;

  const products = await Product.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Product.countDocuments(filter);

  return {
    products,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      itemsPerPage: parseInt(limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  };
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
