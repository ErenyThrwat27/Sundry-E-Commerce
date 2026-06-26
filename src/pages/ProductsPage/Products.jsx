// src/pages/ProductsPage/Products.jsx
import React from "react";
import ProductGrid from "../../components/Products/ProductGrid";
import { useProductStore } from "../../store/ProductStore";

export default function Products() {
  const { products, loading, error, fetchProducts } = useProductStore();

  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center text-red-500">
          <p>{error}</p>
          <button 
            onClick={fetchProducts}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            حاول مرة أخرى
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <ProductGrid 
        title="All products" 
        products={products}
        showItemsCount={true}
        showViewAll={false}
      />
    </div>
  );
}