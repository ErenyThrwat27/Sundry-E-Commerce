// // src/components/ProductCard/ProductCard.jsx
// import React from "react";

// const ProductCard = ({ product }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
//       {/* صورة المنتج */}
//       <div className="h-48 bg-gray-100 flex items-center justify-center">
//         {product.image ? (
//           <img
//             src={product.image}
//             alt={product.title}
//             className="h-full w-full object-contain p-4"
//           />
//         ) : (
//           <span className="text-gray-400 text-sm">No Image</span>
//         )}
//       </div>

//       {/* تفاصيل المنتج */}
//       <div className="p-4">
//         <h3 className="text-sm font-semibold text-gray-800 truncate">
//           {product.title}
//         </h3>
//         <p className="text-xs text-gray-500 mt-1">{product.category}</p>

//         <div className="flex items-center justify-between mt-3">
//           <span className="text-lg font-bold text-gray-900">
//             ${product.price?.toFixed(2)}
//           </span>
//           <div className="flex items-center gap-1 text-sm text-gray-600">
//             <span>★</span>
//             <span>{product.rating?.rate || 0}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;








// src/components/ProductCard/ProductCard.jsx
import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link 
      to={`/product/${product.id}`} 
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 hover:border-blue-300"
    >
      {/* صورة المنتج */}
      <div className="h-48 bg-gray-100 flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-4"
          />
        ) : (
          <span className="text-gray-400 text-sm">No Image</span>
        )}
      </div>

      {/* تفاصيل المنتج */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 truncate">
          {product.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">
            ${product.price?.toFixed(2)}
          </span>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <span>★</span>
            <span>{product.rating?.rate || 0}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;