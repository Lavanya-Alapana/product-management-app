import { useState, useEffect } from 'react';

export const useProducts = (showToast) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOperationLoading, setIsOperationLoading] = useState(false);

  
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('http://localhost:3000/api/products');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      showToast('error', 'Failed to load products. Please try again later.');
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const addProduct = async (newProduct) => {
    try {
      setIsOperationLoading(true);
      const response = await fetch('http://localhost:3000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to add product');
      }
      
      const { product } = await response.json();
      setProducts(prev => [...prev, product]);
      showToast('success', 'Product added successfully!');
      return product;
    } catch (error) {
      console.error('Error adding product:', error);
      showToast('error', error.message || 'Failed to add product. Please try again.');
      throw error;
    } finally {
      setIsOperationLoading(false);
    }
  };

  const updateProduct = async (updatedProduct) => {
    try {
      setIsOperationLoading(true);
      const response = await fetch(`http://localhost:3000/api/products/${updatedProduct._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to update product');
      }
      
      const { product } = await response.json();
      setProducts(prev => prev.map(p => p._id === updatedProduct._id ? product : p));
      showToast('success', 'Product updated successfully!');
      return product;
    } catch (error) {
      console.error('Error updating product:', error);
      showToast('error', error.message || 'Failed to update product. Please try again.');
      throw error;
    } finally {
      setIsOperationLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      setIsOperationLoading(true);
      const response = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to delete product');
      }
      
      setProducts(prev => prev.filter(p => p._id !== id));
      showToast('success', 'Product deleted successfully!');
    } catch (error) {
      console.error('Error deleting product:', error);
      showToast('error', error.message || 'Failed to delete product. Please try again.');
      throw error;
    } finally {
      setIsOperationLoading(false);
    }
  };

  const getProductById = (id) => {
    return products.find(p => p._id === id);
  };

  return {
    products,
    isLoading,
    isOperationLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    refreshProducts: fetchProducts
  };
};
