
import React, { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct, updateProduct } from "../services/api";
import ProductCard from "../components/ProductCard";
import ProductForm from "../components/ProductForm";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("name");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await getProducts();
      setProducts(res.data.product);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (product) => {
    try {
      await addProduct(product);
      setSelectedProduct(null);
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
    setSortBy(criteria);
    const sorted = [...products].sort((a, b) => {
      if (criteria === "price") {
        return a.price - b.price;
      } else if (criteria === "name") {
        return a.name.localeCompare(b.name);
      } else if (criteria === "category") {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });
    setProducts(sorted);
  };

  const handleCancelEdit = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="header">
        <h1>Product Management System</h1>
        <p>Manage your product inventory with ease. Add, edit, search, and organize your products efficiently.</p>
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
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button 
              className={`btn ${sortBy === 'name' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleSort('name')}
            >
               Sort by Name
            </button>
            <button 
              className={`btn ${sortBy === 'price' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleSort('price')}
            >
               Sort by Price
            </button>
            <button 
              className={`btn ${sortBy === 'category' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleSort('category')}
            >
               Sort by Category
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="loading-spinner"></div>
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No Products Found</h3>
            <p>
              {searchTerm 
                ? `No products match "${searchTerm}". Try a different search term.`
                : "Start by adding your first product using the form above."
              }
            </p>
          </div>
        ) : (
          <>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '1rem',
              padding: '0 0.5rem'
            }}>
              <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>
                Products ({filteredProducts.length})
              </h2>
              {searchTerm && (
                <span style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.9rem' 
                }}>
                  Filtered by: "{searchTerm}"
                </span>
              )}
            </div>
            
            <div className="grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onDelete={handleDelete}
                  onEdit={(prod) => setSelectedProduct(prod)}
                  isEditing={selectedProduct?._id === product._id}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default ProductList;
