import React, { use, useMemo } from "react";
import { Link, NavLink } from "react-router";
import { ChevronDown, MapPin, X } from "lucide-react";
import { IoCartOutline } from "react-icons/io5";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import { useCart } from "../context/CartContext";


function Navbar({ location, getLocation, openDropDown, setOpenDropDown }) {
  const { cartItems } = useCart();
  const cartCount =
  (  cartItems || []).reduce(
      (total, item) => total + item.quantity,
      0
    );

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-6">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight text-black"
          >
            <span className="text-indigo-500">C</span>artify
          </Link>

          {/* Address */}
          <div className="relative">
            <div
              onClick={() => setOpenDropDown(!openDropDown)}
              className="flex items-center gap-1 px-3 py-1.5
              bg-slate-800 rounded-full
              text-slate-300
              hover:text-indigo-400 transition cursor-pointer"
            >
              <MapPin size={16} />
              <span className="text-xs leading-tight">
                {location ? (
                  <div>
                    <p className="text-slate-200">{location.county}</p>
                    <p className="text-slate-400">{location.state}</p>
                  </div>
                ) : (
                  "Add Address"
                )}
              </span>
              <ChevronDown size={16} />
            </div>

            {openDropDown && (
              <div className="absolute top-12 left-0 bg-slate-900 border border-slate-800 rounded-xl shadow-lg p-4 w-56">

                <h1 className="flex items-center justify-between text-sm font-semibold text-slate-100 mb-3">
                  Change Location
                  <X
                    size={16}
                    onClick={() => setOpenDropDown(false)}
                    className="cursor-pointer text-slate-400 hover:text-slate-100"
                  />
                </h1>

                <button
                  onClick={getLocation}
                  className="w-full py-2 rounded-full
                  bg-indigo-500 hover:bg-indigo-400 transition
                  text-slate-900 font-semibold text-sm"
                >
                  Detect location
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <nav className="flex items-center  gap-6 text-xl font-semibold">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-slate-700 underline"
                : "text-slate-900 hover:text-slate-700 transition "
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive
                ? "text-slate-700 underline"
                : "text-slate-900 hover:text-slate-700 transition "
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-slate-700 underline"
                : "text-slate-900 hover:text-slate-700 transition "
            }
          >
            About
          </NavLink>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-slate-700 hover:text-indigo-400 transition"
          >
            <IoCartOutline size={28} />
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2
              bg-amber-400 text-slate-900
              text-xs font-bold px-1.5 rounded-full"
              >
                {cartCount}
              </span>
            )}

          </Link>

          {/* Auth */}
          <SignedOut>
            <SignInButton />
          </SignedOut>

          <SignedIn>
            <UserButton />
          </SignedIn>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
