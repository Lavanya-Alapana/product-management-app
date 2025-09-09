// src/components/ProductForm.js
import React, { useState, useEffect } from "react";

const ProductForm = ({ onAdd, onUpdate, selectedProduct, onCancel }) => {
  const [product, setProduct] = useState(
    selectedProduct || { name: "", price: "", description: "", category: "" }
  );
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setProduct(selectedProduct);
    } else {
      setProduct({ name: "", price: "", description: "", category: "" });
    }
    setError("");
  }, [selectedProduct]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!product.name?.trim()) {
      setError("Product name is required");
      return;
    }
    
    if (!product.price || product.price <= 0) {
      setError("Please enter a valid price greater than 0");
      return;
    }

    if (!product.category?.trim()) {
      setError("Product category is required");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      if (selectedProduct) {
        await onUpdate(product);
      } else {
        await onAdd(product);
      }

      // Reset form only if adding new product
      if (!selectedProduct) {
        setProduct({ name: "", price: "", description: "", category: "" });
      }
    } catch (err) {
      setError("Failed to save product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setProduct({ name: "", price: "", description: "", category: "" });
    setError("");
    if (onCancel) onCancel();
  };

  const isEditing = !!selectedProduct;

  return (
    <div className="form-container">
      <h2 className="form-title">
        {isEditing ? " Edit Product" : "➕ Add New Product"}
      </h2>
      
      {error && (
        <div className="error-message">
           {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Product Name *</label>
            <input
              name="name"
              type="text"
              className="form-input"
              placeholder="Enter product name"
              value={product.name}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Price (₹) *</label>
            <input
              name="price"
              type="number"
              className="form-input"
              placeholder="0.00"
              value={product.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <input
              name="category"
              type="text"
              className="form-input"
              placeholder="e.g., Electronics, Clothing, Books"
              value={product.category}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group" style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-input form-textarea"
              placeholder="Enter product description (optional)"
              value={product.description}
              onChange={handleChange}
              disabled={isSubmitting}
              rows="3"
            />
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'flex-end',
          marginTop: '1.5rem',
          flexWrap: 'wrap'
        }}>
          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
               Cancel
            </button>
          )}
          
          <button
            type="submit"
            className={`btn ${isEditing ? 'btn-primary' : 'btn-success'}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading-spinner"></span>
                {isEditing ? 'Updating...' : 'Adding...'}
              </>
            ) : (
              <>
                {isEditing ? ' Update Product' : '➕ Add Product'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
