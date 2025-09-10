import React from 'react';
import { ShoppingBag,Package2, IndianRupee } from 'lucide-react';

export const AppLayout = ({ products, children }) => {
  return (
    <div className="app">
   
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="header-icon">
                <ShoppingBag color="white" size={32} />
              </div>
              <div>
                <h1 className="header-title">Product Manager</h1>
                <p className="header-subtitle">Manage your inventory with precision and style</p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="header-stats">
              <div className="stat-item">
                <div className="stat-value">
                  <Package2 size={20} className="results-icon" />
                  {products.length}
                </div>
                <p className="stat-label">Products</p>
              </div>
              <div className="stat-item">
                <div className="stat-value">
                  <IndianRupee size={20} style={{ color: '#059669' }} />
                  {products.reduce((sum, p) => sum + p.price, 0).toLocaleString()}
                </div>
                <p className="stat-label">Total Value</p>
              </div>
            </div>
          </div>
        </div>
      </header>

   
      <main className="main-content">
        <div className="container">
          <div className="content-section">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
