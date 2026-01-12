import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);


  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev?.find(item => item?.id === product?.id);
      if (existing) {
        return prev.map(item => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    })
  }


  const removeInCart = (product) => {
    setCartItems(prevCart => {
      return prevCart.map(item => item.id === product.id
        ? { ...item, quantity: item.quantity - 1 }
        : item
      )
    })
  }

  const getQty = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  }
  const removeItemCompletely = (productId) => {
    setCartItems(prev => {
      prev.filter(product => product.id !== productId)
    })
  }
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeInCart, getQty  ,removeItemCompletely}}>
      {children}
    </CartContext.Provider>
  )

}
// 
export const useCart = () => {
  return useContext(CartContext);
};

