import React, { useState } from 'react'
import GenerateStars from '../utils/GenerteStars';
import { useCart } from '../context/CartContext';
import { formatIndianCurrency } from '../utils/formatIndianCurreny';
import { useNavigate } from 'react-router';
import AddButton from './AddButton';
useNavigate
function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart, cartItems, removeInCart ,removeItemCompletely } = useCart()
  const discountedPrice = (product.price - (product.price * product.discountPercentage) / 100).toFixed(0);
  const existed = cartItems?.find((item) => item.id == product.id);
  const moreInfo = (product) => {
    navigate(`/product?id=${product.id}`);
  };
  return (
    <div>
      <div
        key={product.id}
        className="group w-65 bg-white rounded-2xl border
             shadow-sm hover:shadow-2xl transition-all duration-300
             overflow-hidden flex flex-col"
      >

        {/* IMAGE SECTION */}
        <div className="relative h-52 bg-slate-100 flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-48 object-contain transition-transform duration-300 group-hover:scale-110"
          />

          {/* Discount Badge */}
          <span className="absolute top-3 left-3 
                     bg-red-500 text-white text-xs font-semibold
                     px-2 py-1 rounded-full">
            {product.discountPercentage.toFixed(0)}% OFF
          </span>
        </div>

        {/* CONTENT */}
        <div className="p-4 flex flex-col gap-2 grow">
          <p className="text-[11px] uppercase tracking-wide text-slate-500">
            {product.category}
          </p>

          <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
            {product.title}
          </h2>

          {/* Rating */}
          <div className="flex items-center gap-1 text-sm">
            <GenerateStars rating={product.rating} />
            <span className="text-gray-600">({product.rating})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-1">
            <span className="text-lg font-bold text-gray-900">
              {formatIndianCurrency(discountedPrice * 91)}
            </span>
            <span className="text-sm line-through text-gray-400">
              {formatIndianCurrency(product.price * 91)}
            </span>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="p-4 pt-0 flex gap-2">

          <AddButton  product={product} />

          <button
            className="flex-1 py-2 rounded-xl text-sm font-semibold
                 border border-gray-300 text-gray-700
                 hover:bg-gray-100 transition"
            onClick={() => { moreInfo(product) }}
          >
            More Info
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
