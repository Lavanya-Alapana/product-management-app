import React, { useState } from 'react';
import { Search, Package, ArrowUpDown, ArrowUp, ArrowDown, Plus, X } from 'lucide-react';
import { ProductTable } from './ProductTable.jsx';
import { AddProductForm } from './AddProductForm.jsx';

export const SidebarLayout = ({ 
  products, 
  onEdit, 
  onDelete, 
  onAddProduct,
  isLoading = false,
  isOperationLoading = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState(null);
  const [sortColumn, setSortColumn] = useState('name');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredAndSortedProducts = React.useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = !categoryFilter || 
        product.category.toLowerCase().includes(categoryFilter.toLowerCase());
      
      return matchesSearch && matchesCategory;
    });

    if (sortOrder && sortColumn) {
      result = result.sort((a, b) => {
        let aValue, bValue;
        
        switch (sortColumn) {
          case 'name':
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case 'price':
            aValue = a.price;
            bValue = b.price;
            break;
          case 'category':
            aValue = a.category.toLowerCase();
            bValue = b.category.toLowerCase();
            break;
          default:
            return 0;
        }
        
        if (sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }

    return result;
  }, [products, searchTerm, sortOrder, sortColumn, categoryFilter]);

  const handleSort = (column) => {
    if (sortColumn !== column) {
      setSortColumn(column);
      setSortOrder('asc');
    } else {
      if (sortOrder === null) setSortOrder('asc');
      else if (sortOrder === 'asc') setSortOrder('desc');
      else setSortOrder(null);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSortOrder(null);
    setCategoryFilter('');
  };

  const getUniqueCategories = () => {
    const categories = [...new Set(products.map(p => p.category))];
    return categories.sort();
  };

  const hasActiveFilters = () => {
    return searchTerm || sortOrder || categoryFilter;
  };

  const handleAddProduct = (productData) => {
    onAddProduct(productData);
    setShowAddForm(false);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="sidebar-layout">
      {/* Left Sidebar - Search and Product List */}
      <div className="left-sidebar">
        <div className="sidebar-header">
          <h2 className="sidebar-title">Products</h2>
          <div className="search-container">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="search-input"
              />
            </div>
          </div>
        </div>

        <div className="product-count">
          <Package size={16} className="count-icon" />
          <span>
            {searchTerm || categoryFilter
              ? `${filteredAndSortedProducts.length} of ${products.length} products`
              : `${products.length} total products`
            }
          </span>
        </div>

        <div className="product-list-container">
          {filteredAndSortedProducts.length === 0 ? (
            <div className="empty-state-sidebar">
              <Package size={32} className="empty-icon" />
              <p className="empty-text">
                {searchTerm || categoryFilter ? 'No products found' : 'No products available'}
              </p>
            </div>
          ) : (
            <ProductTable
              products={filteredAndSortedProducts}
              onEdit={onEdit}
              onDelete={onDelete}
              onSort={handleSort}
              sortColumn={sortColumn}
              sortOrder={sortOrder}
            />
          )}
        </div>
      </div>

      {/* Right Sidebar - Filters and Create Product */}
      <div className="right-sidebar">
        <div className="sidebar-section">
          <h3 className="section-title">Filters</h3>
          
          {hasActiveFilters() && (
            <button onClick={clearFilters} className="clear-all-btn">
              <X size={14} />
              Clear All
            </button>
          )}

          <div className="filter-section">
            <label className="filter-label">Sort</label>
            <div className="sort-options">
              <select
                value={sortColumn || ''}
                onChange={(e) => {
                  setSortColumn(e.target.value);
                  if (e.target.value && !sortOrder) setSortOrder('asc');
                }}
                className="sort-select"
              >
                <option value="">No sorting</option>
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="category">Category</option>
              </select>
              
              {sortColumn && (
                <div className="sort-direction">
                  <button
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className={`sort-direction-btn ${sortOrder === 'asc' ? 'active' : ''}`}
                  >
                    <ArrowUp size={14} />
                    Asc
                  </button>
                  <button
                    onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                    className={`sort-direction-btn ${sortOrder === 'desc' ? 'active' : ''}`}
                  >
                    <ArrowDown size={14} />
                    Desc
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="filter-section">
            <label className="filter-label">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="category-select"
            >
              <option value="">All categories</option>
              {getUniqueCategories().map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="section-title">Create Product</h3>
          
          {!showAddForm ? (
            <button
              onClick={() => setShowAddForm(true)}
              className="create-product-btn"
            >
              <Plus size={16} />
              New Product
            </button>
          ) : (
            <div className="add-form-container">
              <AddProductForm 
                onAdd={handleAddProduct} 
                isLoading={isOperationLoading}
                onCancel={() => setShowAddForm(false)}
                compact={true}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
