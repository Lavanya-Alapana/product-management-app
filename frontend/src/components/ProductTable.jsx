import React, { useState } from 'react';
import { Edit2, Trash2, IndianRupee, Tag, Save, X } from 'lucide-react';

export const ProductTable = ({ products, onEdit, onDelete, onSort, sortColumn, sortOrder }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEditStart = (product) => {
    setEditingId(product._id);
    setEditForm({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category
    });
  };

  const handleEditSave = (productId) => {
    onEdit({
      _id: productId,
      ...editForm
    });
    setEditingId(null);
    setEditForm({});
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };


  return (
    <div className="product-table-container">
      <div className="table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th className="table-header">
                Product Name
              </th>
              <th className="table-header">
                Price
              </th>
              <th className="table-header">
                Category
              </th>
              <th className="table-header">Description</th>
              <th className="table-header">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="table-row">
                {editingId === product._id ? (
                  // Edit mode
                  <>
                    <td className="table-cell">
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="table-input"
                        placeholder="Product name"
                      />
                    </td>
                    <td className="table-cell">
                      <div className="price-input-wrapper">
                        <IndianRupee size={16} className="price-icon-small" />
                        <input
                          type="number"
                          value={editForm.price}
                          onChange={(e) => handleInputChange('price', Number(e.target.value))}
                          className="table-input price-input"
                          placeholder="Price"
                        />
                      </div>
                    </td>
                    <td className="table-cell">
                      <input
                        type="text"
                        value={editForm.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                        className="table-input"
                        placeholder="Category"
                      />
                    </td>
                    <td className="table-cell">
                      <textarea
                        value={editForm.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="table-textarea"
                        placeholder="Description"
                        rows={2}
                      />
                    </td>
                    <td className="table-cell">
                      <div className="table-actions">
                        <button
                          onClick={() => handleEditSave(product._id)}
                          className="table-action-btn save"
                          title="Save changes"
                        >
                          <Save size={16} />
                        </button>
                        <button
                          onClick={handleEditCancel}
                          className="table-action-btn cancel"
                          title="Cancel editing"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  // View mode
                  <>
                    <td className="table-cell">
                      <div className="product-name-cell">
                        <span className="product-name-text">{product.name}</span>
                      </div>
                    </td>
                    <td className="table-cell">
                      <div className="price-cell">
                        <IndianRupee size={16} className="price-icon-small" />
                        <span className="price-text">
                          {product.price.toLocaleString()}
                        </span>
                      </div>
                    </td>
                    <td className="table-cell">
                      <span className="category-badge">
                        <Tag size={12} />
                        {product.category}
                      </span>
                    </td>
                    <td className="table-cell">
                      <div className="description-cell">
                        {product.description}
                      </div>
                    </td>
                    <td className="table-cell">
                      <div className="table-actions">
                        <button
                          onClick={() => handleEditStart(product)}
                          className="table-action-btn edit"
                          title="Edit product"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => onDelete(product._id)}
                          className="table-action-btn delete"
                          title="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
