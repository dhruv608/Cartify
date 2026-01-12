import React, { useContext } from 'react'
import { DataContext } from '../context/DataContext'
import CategoryCard from './CategoryCard';
import { useNavigate } from "react-router";
function Category() {
  const { products } = useContext(DataContext);
  const categories = products.map(p => p.category)
  const uniqueCategories = [... new Set(categories)]
  const categoriesWithImages = uniqueCategories.map(category => {
    const product = products.find(p => p.category === category);
    return {
      name: category,
      image: product.thumbnail
    }
  })
  console.log(categoriesWithImages);



  const navigate = useNavigate();
  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`)
  }
  return (
    <div>
      <h2 className='font-bold h-30 text-4xl text-slate-800 p-2 mb-2 text-center '>All Categories</h2>
      <div className="flex flex-wrap justify-center mb-5 gap-6">
        {categoriesWithImages.map((product) => {
          return (
            <div key={product.name} onClick={()=>handleCategoryClick(product.name)}>
              <CategoryCard  product={product}  />
            </div>
          )
        })}
      </div>

    </div >
  )
}

export default Category
