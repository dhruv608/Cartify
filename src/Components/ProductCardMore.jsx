import React, { useContext, useMemo } from "react";
import { useSearchParams } from "react-router";
import { DataContext } from "../context/DataContext";
import { formatIndianCurrency } from "../utils/formatIndianCurreny";
import AddButton from "./AddButton";

function ProductCardMore() {
  const { products } = useContext(DataContext)
  const [searchParams] = useSearchParams();
  const id = Number(searchParams.get("id"));

  const product = useMemo(() => {
    return products.find(p => p.id === id);
  }, [id, products]);

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-16">

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* IMAGE GALLERY */}
        <div className="flex gap-4">
          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt=""
                className="w-20 h-20 object-contain bg-slate-100 rounded-xl cursor-pointer hover:ring-2 ring-black"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 bg-slate-100 rounded-3xl flex items-center justify-center p-10">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-105 object-contain hover:scale-105 transition"
            />
          </div>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="space-y-6">

          <p className="uppercase text-sm tracking-wide text-slate-500">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-900">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-lg">★★★★★</span>
            <span className="text-gray-600">
              {product.rating} ({product.reviews.length} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-black">
              {formatIndianCurrency(discountedPrice * 91)}
            </span>
            <span className="line-through text-gray-400 text-lg">
              {formatIndianCurrency(product.price * 91)}
            </span>
            <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">
              {product.discountPercentage.toFixed(0)}% OFF
            </span>
          </div>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">
            {product.description}
          </p>

          {/* ACTIONS */}
          <div className="flex gap-4 pt-4">

            <AddButton product={product} />


            <button className="px-6 py-3 rounded-xl border font-semibold hover:bg-gray-100">
              Buy Now
            </button>
          </div>

          {/* EXTRA INFO */}
          <div className="pt-6 border-t text-sm text-gray-600 space-y-1">
            <p>Brand: <strong>{product.brand}</strong></p>
            <p>Stock: <strong>{product.stock}</strong></p>
            <p>Status: {product.availabilityStatus}</p>
            <p>Shipping: {product.shippingInformation}</p>
            <p>Warranty: {product.warrantyInformation}</p>
          </div>

        </div>
      </div>

      {/* REVIEWS SECTION */}
      <div className="space-y-6">

        <h2 className="text-2xl font-bold text-gray-900">
          Customer Reviews
        </h2>

        <div className="space-y-4">
          {product.reviews.map((review, idx) => (
            <div
              key={idx}
              className="border rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">
                  {review.reviewerName}
                </h4>
                <span className="text-yellow-500">
                  {"★".repeat(review.rating)}
                </span>
              </div>

              <p className="text-gray-700">
                {review.comment}
              </p>

              <p className="text-xs text-gray-400">
                {new Date(review.date).toDateString()}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>

  );
}

export default ProductCardMore;
