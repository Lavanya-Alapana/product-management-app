import React from 'react';
import { SidebarLayout } from './SidebarLayout.jsx';

export const ProductManager = ({ 
  products, 
  isLoading, 
  isOperationLoading,
  onAddProduct,
  onEditProduct,
  onDeleteProduct 
}) => {
  return (
    <SidebarLayout
      products={products}
      onEdit={onEditProduct}
      onDelete={onDeleteProduct}
      onAddProduct={onAddProduct}
      isLoading={isLoading}
      isOperationLoading={isOperationLoading}
    />
  );
};
