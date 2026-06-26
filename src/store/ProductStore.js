// src/store/ProductStore.js
import { useState, useEffect } from "react";

export const useProductStore = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // جلب جميع المنتجات
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message || "حدث خطأ"); 
    } finally {
      setLoading(false);
    }
  };

  // جلب منتج واحد فقط
  const getProduct = async (id) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      return data;
    } catch (err) {
      console.error("Error fetching product:", err); 
      return null;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    getProduct  
  };
};