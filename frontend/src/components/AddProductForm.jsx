import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

export const AddProductForm = ({ onAdd, isLoading = false, onCancel, compact = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    category: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.price.trim()) newErrors.price = 'Price is required';
    else if (isNaN(Number(form.price)) || Number(form.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.category.trim()) newErrors.category = 'Category is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    onAdd({
      name: form.name.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      category: form.category.trim()
    });
    
    // Reset form
    setForm({ name: '', price: '', description: '', category: '' });
    setErrors({});
    setIsOpen(false);
  };

  const handleCancel = () => {
    setForm({ name: '', price: '', description: '', category: '' });
    setErrors({});
    setIsOpen(false);
    if (onCancel) onCancel();
  };

  // For compact mode (sidebar), always show the form
  if (compact) {
    return (
      <div className={`product-form ${compact ? 'compact' : ''}`}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
              placeholder="Product Name"
              className={`form-input ${errors.name ? 'error' : ''}`}
            />
            {errors.name && <p className="error-message">{errors.name}</p>}
          </div>
          
          <div className="form-group">
            <label className="form-label">Price</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({...form, price: e.target.value})}
              placeholder="Price"
              step="0.01"
              className={`form-input ${errors.price ? 'error' : ''}`}
            />
            {errors.price && <p className="error-message">{errors.price}</p>}
          </div>
          
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({...form, description: e.target.value})}
              placeholder="Description"
              rows={3}
              className={`form-textarea ${errors.description ? 'error' : ''}`}
            />
            {errors.description && <p className="error-message">{errors.description}</p>}
          </div>
          
          <div className="form-group">
            <label className="form-label">Category</label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({...form, category: e.target.value})}
              placeholder="Category"
              className={`form-input ${errors.category ? 'error' : ''}`}
            />
            {errors.category && <p className="error-message">{errors.category}</p>}
          </div>
          
          <div className="form-actions compact">
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-success"
            >
              {isLoading ? 'Adding...' : 'Add Product'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (!isOpen) {
    return (
      <div className="add-product-trigger">
        <button
          onClick={() => setIsOpen(true)}
          className="add-product-btn-modern"
        >
          <Plus size={18} />
          <span>Add Product</span>
        </button>
      </div>
    );
  }

  return (
    <div className="product-form">
      <div className="form-header">
        <div className="form-title-section">
          <div className="form-icon">
            <Plus color="white" size={20} />
          </div>
          <h3 className="form-title">Add New Product</h3>
        </div>
        <button
          onClick={handleCancel}
          className="close-btn"
        >
          <X size={20} />
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
            placeholder="Product Name"
            className={`form-input ${errors.name ? 'error' : ''}`}
          />
          {errors.name && <p className="error-message">{errors.name}</p>}
        </div>
        
        <div className="form-group">
          <label className="form-label">Price</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({...form, price: e.target.value})}
            placeholder="Price"
            step="0.01"
            className={`form-input ${errors.price ? 'error' : ''}`}
          />
          {errors.price && <p className="error-message">{errors.price}</p>}
        </div>
        
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({...form, description: e.target.value})}
            placeholder="Description"
            rows={4}
            className={`form-textarea ${errors.description ? 'error' : ''}`}
          />
          {errors.description && <p className="error-message">{errors.description}</p>}
        </div>
        
        <div className="form-group">
          <label className="form-label">Category</label>
          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm({...form, category: e.target.value})}
            placeholder="Category"
            className={`form-input ${errors.category ? 'error' : ''}`}
          />
          {errors.category && <p className="error-message">{errors.category}</p>}
        </div>
        
        <div className="form-actions">
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-success"
          >
            {isLoading ? 'Adding...' : 'Add Product'}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
