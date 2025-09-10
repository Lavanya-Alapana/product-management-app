import React from 'react';
import { useProducts } from './hooks/useProducts.js';
import { useToast } from './hooks/useToast.js';
import { useModal } from './hooks/useModal.js';
import { AppLayout } from './components/AppLayout.jsx';
import { ProductManager } from './components/ProductManager.jsx';
import { ConfirmationModal } from './components/ConfirmationModal.jsx';
import { Toast } from './components/Toast.jsx';

function App() {
  // Custom hooks for state management
  const { toast, showToast, hideToast } = useToast();
  const { deleteModal, openDeleteModal, closeDeleteModal } = useModal();
  const {
    products,
    isLoading,
    isOperationLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById
  } = useProducts(showToast);


  const handleDeleteProduct = (id) => {
    const product = getProductById(id);
    if (product) {
      openDeleteModal(id, product.name);
    }
  };

  const confirmDelete = async () => {
    if (!deleteModal.productId) return;
    await deleteProduct(deleteModal.productId);
    closeDeleteModal();
  };

  return (
    <AppLayout products={products}>
      <ProductManager
        products={products}
        isLoading={isLoading}
        isOperationLoading={isOperationLoading}
        onAddProduct={addProduct}
        onEditProduct={updateProduct}
        onDeleteProduct={handleDeleteProduct}
      />

    
      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteModal.productName}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
        isLoading={isOperationLoading}
      />

 
      <Toast
        isVisible={toast.isVisible}
        type={toast.type}
        message={toast.message}
        onClose={hideToast}
      />
    </AppLayout>
  );
}

export default App;
