import React from "react";

const ProductCard = ({ title, price, isAvailable, discount = 0, image }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition p-4">
      {/* Product Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-md"
      />

      {/* Product Info */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <p className="text-gray-600">₹{price}</p>

        {/* Discount */}
        {discount > 0 && (
          <p className="text-green-600 font-medium">
            🎉 {discount}% Off
          </p>
        )}

        {/* Availability */}
        {isAvailable ? (
          <p className="text-green-500 font-semibold mt-2">✅ Available</p>
        ) : (
          <p className="text-red-500 font-semibold mt-2">❌ Out of Stock</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
