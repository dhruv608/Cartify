import React from "react";
import { useCart } from "../context/CartContext";
import { formatIndianCurrency } from "../utils/formatIndianCurreny";

function Cart() {
  const { cartItems, addToCart, removeInCart, getQty, removeItemCompletely } = useCart();
  const removeItemFromCartByConfirm = () => {
    const ok = window.confirm(
      "Are you sure you want to remove this item from cart?"
    );
    if (ok) {
      removeItemCompletely(item.id);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-8 text-center">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">
          Your cart is empty
        </p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT: CART ITEMS */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 bg-white rounded-2xl border shadow-sm"
              >
                {/* Image */}
                <div className="w-24 h-24 bg-slate-100 rounded-xl flex items-center justify-center">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-20 object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h2 className="font-semibold text-gray-800 line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-500 capitalize">
                    {item.category}
                  </p>

                  <p className="mt-1 font-bold text-gray-900">
                    {formatIndianCurrency(item.price * 91)}
                  </p>

                </div>


                <div className="flex items-center gap-3">
                  <button className="w-8 h-8 rounded-full border text-lg"
                    onClick={() => {
                      if (item.quantity === 1) {
                        const ok = window.confirm(
                          "Are you sure you want to remove this item from cart?"
                        );
                        if (ok) {
                          removeItemCompletely(item.id);
                        }
                      } else {
                        removeInCart(item);
                      }
                    }}
                  >
                    -
                  </button>
                  <span className="font-semibold">
                    {item.quantity}
                  </span>
                  <button className="w-8 h-8 rounded-full border text-lg"
                    onClick={() => addToCart(item)}>
                    +
                  </button>
                </div>

                {/* Remove */}
                <button className="text-sm text-red-500 hover:underline"

                  onClick={() => {
                    const ok = window.confirm(
                      "Are you sure you want to remove this item from cart?"
                    );
                    if (ok) {
                      removeItemCompletely(item.id);
                    }
                  }

                  }



                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="bg-white rounded-2xl border shadow-sm p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">
              Order Summary
            </h2>

            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Subtotal</span>
              <span>$---</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Delivery</span>
              <span>Free</span>
            </div>

            <div className="border-t my-4"></div>

            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span>$---</span>
            </div>

            <button className="w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition">
              Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;
