import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const DataContext = createContext(null);


export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  // fetch all products from api
  const fetchAllProducts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products?limit=194")
      setProducts(res.data.products) // axios mai .data se aata hai data 
      
      console.log(res.data.products);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(()=>{
    fetchAllProducts();
  },[])


  
  return <DataContext.Provider
    value={{ products, setProducts, fetchAllProducts }}>
    {children}
  </DataContext.Provider>
}