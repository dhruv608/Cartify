import React, { useContext, useMemo, useState } from 'react'
import { DataContext } from '../context/DataContext'
import ProductCard from '../Components/ProductCard';
import { useSearchParams } from "react-router"

function Products() {
  const [sortPrice, setSortPrice] = useState("");
  const [search, setSearch] = useState("");

  const { products } = useContext(DataContext)
  const categories = [...new Set(products.map(p => p.category))]
  const [searchParams, setSearchParams] = useSearchParams();   // searchParams se url se data lena or 
  //  setSearchParams se url mai dalana data 

  const category = searchParams.get('category') || ""
  //category lena url se by .get()

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (category.trim()) {
      result = result.filter(p => p.category === category);
    }
    if (sortPrice === "low") {
      result = result.sort((a, b) => a.price - b.price)
    }
    if (sortPrice === "high") {
      result = result.sort((a, b) => b.price - a.price)
    }
    if (search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );

    }

    return result;
  }, [products, category, sortPrice, search])

  return (
    <div>
      {/* Category Name */}
      <div>
        <h2 className='font-bold capitalize text-center font-2xl'>
          {(filteredProducts.length == products.length)
            ? "All Products"
            : `${category} Products`
          }
        </h2>
      </div>

      {/* filter div */}
      <div className="flex flex-wrap items-center justify-center gap-4 
                bg-linear-to-r from-slate-950 via-slate-900 to-slate-950 p-4 rounded-2xl border shadow-sm">

        {/* Sort by Price */}
        <select
          onChange={(e) => setSortPrice(e.target.value)}
          className="px-4 py-2 rounded-xl border 
               bg-slate-50 text-sm font-medium
               focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-xl border w-64
               bg-slate-50 text-sm
               focus:outline-none focus:ring-2 focus:ring-black"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => {
            const value = e.target.value;
            value ? setSearchParams({ category: value }) : setSearchParams({});
          }}
          className="px-4 py-2 rounded-xl border
               bg-slate-50 text-sm font-medium
               focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

      </div>

      {/* products lists */}
      <div className='flex flex-wrap gap-3 mt-5 justify-center'>
        {
          filteredProducts.map(product => {
            return <ProductCard product={product} key={product.id} />
          })
        }
      </div>
    </div>
  )
}

export default Products
