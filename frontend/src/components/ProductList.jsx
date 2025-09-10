import React, { useState, useMemo } from 'react';
import { Search, Package, Filter, X} from 'lucide-react';
import { ProductTable } from './ProductTable.jsx';

export const ProductList = ({ 
  products, 
  onEdit, 
  onDelete, 
  isLoading = false 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState(null);
  const [sortColumn, setSortColumn] = useState('price');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: ''
  });

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter(product => {
      // Text search
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Category filter
      const matchesCategory = !filters.category || 
        product.category.toLowerCase().includes(filters.category.toLowerCase());
      
      return matchesSearch && matchesCategory;
    });

    if (sortOrder) {
      result = result.sort((a, b) => {
        let aValue, bValue;
        
        switch (sortColumn) {
          case 'name':
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case 'category':
            aValue = a.category.toLowerCase();
            bValue = b.category.toLowerCase();
            break;
          case 'price':
          default:
            aValue = a.price;
            bValue = b.price;
            break;
        }
        
        if (sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }

    return result;
  }, [products, searchTerm, sortOrder, sortColumn, filters]);

  const toggleSort = (column = 'price') => {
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
    setFilters({ category: '' });
    setSearchTerm('');
    setSortOrder(null);
  };

  const getUniqueCategories = () => {
    const categories = [...new Set(products.map(p => p.category))];
    return categories.sort();
  };

  const hasActiveFilters = () => {
    return filters.category || searchTerm || sortOrder;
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
    <div className="product-list">
    
      <div className="search-controls">
        <div className="search-row">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products by name, category, or description..."
              className="search-input"
            />
          </div>
          
          <div className="control-buttons">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`filter-btn ${showFilters ? 'active' : ''}`}
            >
              <Filter size={16} />
              Filters
              {hasActiveFilters() && <span className="filter-count">{Object.values(filters).filter(v => v).length + (searchTerm ? 1 : 0)}</span>}
            </button>
            
            {hasActiveFilters() && (
              <button
                onClick={clearFilters}
                className="clear-btn"
              >
                <X size={16} />
                Clear
              </button>
            )}
          </div>
        </div>

        {showFilters && (
          <div className="filters-panel">
            <div className="filters-row">
              <div className="filter-group">
                <label className="filter-label">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({...filters, category: e.target.value})}
                  className="filter-select"
                >
                  <option value="">All Categories</option>
                  {getUniqueCategories().map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
           
            </div>
          </div>
        )}
      </div>

     
      <div className="results-summary">
        <Package size={18} className="results-icon" />
        <span>
          {searchTerm 
            ? `${filteredAndSortedProducts.length} of ${products.length} products found`
            : `${products.length} products total`
          }
        </span>
      </div>

     
      {filteredAndSortedProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-card">
            <div className="empty-state-icon">
              <Package size={48} color="white" />
            </div>
            <h3 className="empty-state-title">
              {searchTerm ? 'No products found' : 'No products available'}
            </h3>
            <p className="empty-state-text">
              {searchTerm 
                ? 'Try adjusting your search terms or add some products to get started.'
                : 'Add your first product to get started.'
              }
            </p>
          </div>
        </div>
      ) : (
        <ProductTable
          products={filteredAndSortedProducts}
          onEdit={onEdit}
          onDelete={onDelete}
          onSort={toggleSort}
          sortColumn={sortColumn}
          sortOrder={sortOrder}
        />
      )}
    </div>
  );
};
