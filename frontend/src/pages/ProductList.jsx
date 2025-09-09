import React, { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  deleteProduct,
  updateProduct,
} from "../services/api";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    loadProducts();
  }, [currentPage, searchTerm, categoryFilter, sortBy, sortOrder]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm,
        category: categoryFilter,
        sortBy,
        sortOrder,
      };

      const res = await getProducts(params);
      setProducts(res.data.products || []);
      setPagination(res.data.pagination || {});
    } catch (error) {
      console.error("Error loading products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (product) => {
    try {
      await addProduct(product);
      setSelectedProduct(null);
      setCurrentPage(1); // Reset to first page
      loadProducts();
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        loadProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  const handleUpdate = async (product) => {
    try {
      await updateProduct(product._id, product);
      setSelectedProduct(null);
      loadProducts();
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const handleSort = (criteria) => {
    if (sortBy === criteria) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(criteria);
      setSortOrder("asc");
    }
    setCurrentPage(1); // Reset to first page when sorting
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleCategoryFilter = (value) => {
    setCategoryFilter(value);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleCancelEdit = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="header">
        <h1>Product Management</h1>
        <p>
          Streamline your inventory with powerful search, filtering, and
          management tools.
        </p>
      </header>

      {/* Product Form Section */}
      <section className="controls-section">
        <ProductForm
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          selectedProduct={selectedProduct}
          onCancel={handleCancelEdit}
        />

        {/* Search and Sort Controls */}
        <div className="search-sort-container">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search products by name..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <div className="filter-container">
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => handleCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Books">Books</option>
              <option value="Home">Home</option>
              <option value="Sports">Sports</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <button
              className={`btn ${
                sortBy === "name" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => handleSort("name")}
            >
              {sortBy === "name" && sortOrder === "asc" ? "↑" : "↓"} Name
            </button>
            <button
              className={`btn ${
                sortBy === "price" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => handleSort("price")}
            >
              {sortBy === "price" && sortOrder === "asc" ? "↑" : "↓"} Price
            </button>
            <button
              className={`btn ${
                sortBy === "category" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => handleSort("category")}
            >
              {sortBy === "category" && sortOrder === "asc" ? "↑" : "↓"}{" "}
              Category
            </button>
            <button
              className={`btn ${
                sortBy === "createdAt" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => handleSort("createdAt")}
            >
              {sortBy === "createdAt" && sortOrder === "asc" ? "↑" : "↓"} Date
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section>
        {loading ? (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: "1rem", color: "var(--text-secondary)" }}>
              Loading products...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No Products Found</h3>
            <p>
              {searchTerm || categoryFilter
                ? `No products match your filters. Try adjusting your search criteria.`
                : "Start by adding your first product using the form above."}
            </p>
          </div>
        ) : (
          <>
            <div className="products-header">
              <div className="products-title">
                <h2>Products</h2>
                <span className="products-count">
                  {pagination.totalItems} items
                </span>
              </div>
              <div className="products-info">
                {(searchTerm || categoryFilter) && (
                  <div className="active-filters">
                    {searchTerm && (
                      <span className="filter-tag">Search: "{searchTerm}"</span>
                    )}
                    {categoryFilter && (
                      <span className="filter-tag">
                        Category: "{categoryFilter}"
                      </span>
                    )}
                  </div>
                )}
                <span className="page-info">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
              </div>
            </div>

            <div className="grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onDelete={handleDelete}
                  onEdit={(prod) => setSelectedProduct(prod)}
                  isEditing={selectedProduct?._id === product._id}
                />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  className="btn btn-secondary"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                >
                  ← Previous
                </button>

                <div className="pagination-pages">
                  {Array.from(
                    { length: pagination.totalPages },
                    (_, i) => i + 1
                  )
                    .filter((page) => {
                      // Show first page, last page, current page, and pages around current
                      return (
                        page === 1 ||
                        page === pagination.totalPages ||
                        Math.abs(page - currentPage) <= 2
                      );
                    })
                    .map((page, index, array) => {
                      // Add ellipsis if there's a gap
                      const showEllipsis =
                        index > 0 && page - array[index - 1] > 1;
                      return (
                        <React.Fragment key={page}>
                          {showEllipsis && (
                            <span className="pagination-ellipsis">...</span>
                          )}
                          <button
                            className={`btn ${
                              page === currentPage
                                ? "btn-primary"
                                : "btn-secondary"
                            }`}
                            onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </button>
                        </React.Fragment>
                      );
                    })}
                </div>

                <button
                  className="btn btn-secondary"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default ProductList;
