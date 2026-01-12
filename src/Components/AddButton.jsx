import React from 'react'
import { useCart } from '../context/CartContext'

function AddButton({ product }) {
  const { addToCart, removeInCart, getQty } = useCart()

  const qty = getQty(product.id);

  const handleMinus = () => {
    if (qty === 1) {
      const confirmDelete = window.confirm(
        "Are you sure you want to remove this item from cart?"
      );

      if (confirmDelete) {
        removeItemCompletely(product.id);
      }
    } else {
      removeInCart(product.id);
    }
  };

  return (
    <>

      {qty != 0 ?
        <div className='flex justify-between items-center text-2xl pb-1 bg-slate-600 border rounded-2xl w-20 px-2 text-white'>

          <div >
            <button onClick={() => removeInCart(product)}>-</button>
          </div >

          <div>
            <p >{qty}</p>
          </div>

          <div>
            <button className=''
              onClick={() => (addToCart(product))}
            >+</button>
          </div>

        </div >
        :
        <button onClick={() => addToCart(product)} className='bg-black text-white rounded-2xl px-2'>Add to Cart</button>
      }

    </>


  )
}

export default AddButton
