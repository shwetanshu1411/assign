"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function BundleCard({ product }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">

      {/* Image Section */}
      <div className="relative bg-[#efe3c5] p-6 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="h-48 object-contain"
        />

        {/* Tag */}
        <span className="absolute bottom-4 left-4 bg-yellow-500 text-black text-xs px-3 py-1 rounded-full">
          {product.tag}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">

        {/* Rating */}
        <div className="flex items-center gap-1 text-green-600">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
          <span className="text-gray-500 text-sm ml-2">
            ({product.reviews})
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 text-lg font-semibold">
          {product.name}
        </h3>

        {/* Price */}
        <p className="mt-2 text-gray-700 font-medium">
          Rs. {product.price}
        </p>

        {/* Quantity + Button */}
        <div className="mt-4 flex items-center gap-3">

          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
              className="px-3 py-2"
            >
              -
            </button>
            <span className="px-3">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="px-3 py-2"
            >
              +
            </button>
          </div>

          <button className="flex-1 bg-[#d6bfa4] hover:bg-[#c9ad8f] text-black py-2 rounded-lg font-medium transition">
            Add to cart
          </button>

        </div>
      </div>
    </div>
  );
}
