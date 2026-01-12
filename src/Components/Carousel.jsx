import React, { useContext, useEffect, useMemo } from "react";
import { DataContext } from "../context/DataContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Carousel() {
  const { fetchAllProducts, products } = useContext(DataContext);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const featured = useMemo(() => {
    if (!products.length) return [];
    return products
      .slice()
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);
  }, [products]);

  return (
    <section className="relative">
      <Swiper
        modules={[Navigation, Pagination,Autoplay]}
        navigation
        pagination={{ clickable: true }}
        slidesPerView={1}
        autoplay={{
          delay: 3000,          // 3 seconds
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {featured.map((product) => (
          <SwiperSlide key={product.id}>
            <div
              className="
              flex items-center
              min-h-[90vh]
              bg-linear-to-r from-slate-950 via-slate-900 to-slate-950
              text-slate-100
            "
            >
              <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">

                {/* LEFT */}
                <div className="w-1/2 space-y-4 space-x-2 mx-9">
                  <span className="text-xs tracking-widest text-indigo-400 font-semibold">
                    FEATURED PRODUCT
                  </span>

                  <h1 className="text-5xl font-bold leading-tight">
                    {product.title}
                  </h1>

                  <p className="text-slate-400 max-w-md text-sm leading-relaxed">
                    {product.description}
                  </p>

                  <button
                    className="
                    mt-4 px-6 py-2.5 rounded-full
                    bg-amber-400 text-slate-900
                    font-semibold
                    hover:bg-amber-300 transition
                  "
                  >
                    Shop Now
                  </button>
                </div>

                {/* RIGHT */}
                <div className="w-1/2 flex justify-center mx-20 hover:scale-120">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="
                   w-105 h-105
      rounded-full
      flex items-center justify-center
      bg-slate-900
      shadow-[0_0_60px_rgba(59,130,246,0.35)]
                  "
                  />
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Carousel;
