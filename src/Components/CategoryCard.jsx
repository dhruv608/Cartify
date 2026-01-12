

function CategoryCard({product}) {
  console.log("Card");
  
  return (
    <div
      className="flex relative hover:scale-105 items-center justify-between w-full md:w-105 p-6 rounded-2xl border-2
                bg-linear-to-br  from-slate-900 via-slate-700 to-slate-500 shadow-sm hover:shadow-xl transition-all duration-300"
    >

      {/* Image */}
      <div className="w-40 h-40 flex items-center justify-center rounded-full 
                      ">
        <img
          src={product.image}
          alt={product.name}
          className="w-40 h-40 drop-shadow-[0_0_25px_rgba(56,189,248,0.7)] relative object-contain"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col items-start gap-3 ">
        <h2 className="text-2xl font-bold capitalize absolute top-10 right-8  text-slate-200">
          {product.name}
        </h2>

        <button
          className="px-5 py-2  absolute  bottom-10 right-8 rounded-full text-m font-semibold 
                     bg-black text-white hover:bg-gray-800 
                     transition-all duration-300"
        >
          View 
        </button>
      </div>
    </div>
  )
}

export default CategoryCard
