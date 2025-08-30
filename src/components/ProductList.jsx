import React from "react";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: 2999,
      isAvailable: true,
      discount: 15,
      image: "https://picsum.photos/300/200?random=1",
    },
    {
      id: 2,
      title: "Smart Watch",
      price: 4999,
      isAvailable: false,
      image: "https://picsum.photos/300/200?random=2",
    },
    {
      id: 3,
      title: "Gaming Mouse",
      price: 1499,
      isAvailable: true,
      discount: 10,
      image: "https://picsum.photos/300/200?random=3",
    },
    {
      id: 4,
      title: "Bluetooth Speaker",
      price: 1999,
      isAvailable: true,
      image: "https://picsum.photos/300/200?random=4",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        🛒 Product Listings
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            isAvailable={product.isAvailable}
            discount={product.discount}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
