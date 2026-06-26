// src/pages/ProductDetails/ProductDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductStore } from "../../store/ProductStore";

export default function ProductDetails() {
  // 1. GET THE PRODUCT ID FROM THE URL
  const { id } = useParams();
  const navigate = useNavigate();
  
  // 2. GET DATA FROM THE STORE
  const { products, getProduct } = useProductStore();
  
  // 3. STATE FOR THE PRODUCT AND LOADING
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // 4. LOAD THE PRODUCT WHEN THE PAGE OPENS
  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      
      // Try to find product in the existing list
      const foundProduct = products.find(p => p.id === Number(id));
      
      if (foundProduct) {
        // Found it! Use it directly
        setProduct(foundProduct);
      } else {
        // Not found! Get it from the API
        const data = await getProduct(id);
        setProduct(data);
      }
      
      setLoading(false);
    }
    
    fetchProduct();
  }, [id, products, getProduct]);

  // 5. SHOW LOADING MESSAGE
  if (loading) {
    return <div>Loading...</div>;
  }

  // 6. SHOW ERROR IF PRODUCT NOT FOUND
  if (!product) {
    return (
      <div>
        <p>Product not found</p>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

   return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button 
        onClick={() => navigate(-1)}
        className="text-blue-600 hover:underline mb-6"
      >
        ← Back to products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow">
        <div className="flex justify-center">
          <img 
            src={product.image} 
            alt={product.title}
            className="h-96 object-contain"
          />
        </div>

        <div>
          <p className="text-sm text-gray-500 uppercase">{product.category}</p>
          <h1 className="text-2xl font-bold mt-2">{product.title}</h1>
          
          <div className="flex items-center gap-2 mt-2">
            <span className="text-yellow-500">⭐</span>
            <span>{product.rating?.rate || 0}</span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-500">{product.rating?.count || 0} reviews</span>
          </div>

          <p className="text-3xl font-bold mt-4">${product.price?.toFixed(2)}</p>
          <p className="text-gray-600 mt-4 border-t border-b py-4">
            {product.description}
          </p>

          <button 
            className="w-full bg-[#ee792e] text-white py-3 rounded-lg hover:bg-[#d46a1f] mt-4"
            onClick={() => alert("تم إضافة المنتج! 🛒")}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}