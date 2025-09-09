// src/components/ProductCard.js
import React from "react";

const ProductCard = ({ product, onDelete, onEdit, isEditing }) => {
  return (
    <div className={`card ${isEditing ? "card-editing" : ""}`}>
      <div className="card-header">
        <h3 className="card-title">{product.name}</h3>
        {product.category && (
          <span className="card-category">{product.category}</span>
        )}
      </div>

      <div className="card-price">
        ₹{product.price?.toLocaleString("en-IN")}
      </div>

      {product.description && (
        <p className="card-description">{product.description}</p>
      )}

      <div className="card-actions">
        <button
          className="btn btn-secondary"
          onClick={() => onEdit(product)}
          disabled={isEditing}
        >
          {isEditing ? "✏️ Editing..." : "✏️ Edit"}
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(product._id)}
        >
          🗑️ Delete
        </button>
      </div>

      {isEditing && <div className="editing-badge">✏️ EDITING</div>}
    </div>
  );
};

export default ProductCard;
