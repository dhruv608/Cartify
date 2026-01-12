import { BrowserRouter, Routes, Route } from "react-router";
import Products from './pages/Products';
import Home from './pages/Home';
import About from './pages/About';
import Cart from './pages/Cart';
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Components/Navbar";
import ProductCardMore from "./Components/ProductCardMore";

function App() {
  const [location, setLocation] = useState();
  const [openDropDown, setOpenDropDown] = useState(false);
  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      // console.log(pos.coords)
      const { latitude, longitude } = pos.coords;
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url);
        // console.log(location);
        const exactLocation = location.data.address;
        setLocation(exactLocation)
        setOpenDropDown(false)
      } catch (error) {
        console.log(error);

      }
    },
      (error) => {
        console.log(error)
      }
    )
  }
  useEffect(() => {
    getLocation()
  }, [])

  return (
    <BrowserRouter>
      <Navbar location={location} getLocation={getLocation} openDropDown={openDropDown} setOpenDropDown={setOpenDropDown} />
      <Routes>
        <Route path='/' element={<Home />} ></Route>
        <Route path='/products' element={<Products />} ></Route>
        <Route path='/product' element={<ProductCardMore />} />
        <Route path='/about' element={<About />} ></Route>
        <Route path='/cart' element={<Cart />} ></Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
