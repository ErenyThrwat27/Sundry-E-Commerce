// src/components/Products/ProductGrid.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";

const ProductGrid = ({ 
  title, 
  products = [], 
  showItemsCount = false,
  showViewAll = true 
}) => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* رأس القسم */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          {showItemsCount && (
            <p className="text-sm text-gray-500 mt-1">
              {products.length} items available
            </p>
          )}
        </div>
        
        {/* ✅ عرض زر View all فقط إذا showViewAll = true */}
        {showViewAll && (
          <button 
            className="text-blue-600 hover:text-blue-800 hover:underline text-sm font-medium transition-colors"
            onClick={() => navigate("/products")}
          >
            View all
          </button>
        )}
      </div>

      {/* شبكة المنتجات */}
      {products.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No products available
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductGrid;