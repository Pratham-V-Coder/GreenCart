import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    getCartAmount,
    navigate,
    axios,
    user,
    setCartItems,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");

  // FETCH ADDRESS
  const getUserAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get", {
        withCredentials: true,
      });

      if (data.success && data.address) {
        setSelectedAddress(data.address); // ✅ single object, not array
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch address");
    }
  };

  // BUILD CART ARRAY
  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find((item) => item._id === key);
      const quantity =
        typeof cartItems[key] === "object"
          ? cartItems[key].quantity
          : cartItems[key];
      if (product && quantity > 0) {
        tempArray.push({ ...product, quantity });
      }
    }
    setCartArray(tempArray);
  };

  useEffect(() => {
    if (products.length > 0 && cartItems) {
      getCart();
    }
  }, [products, cartItems]);

  useEffect(() => {
    if (user) {
      getUserAddress();
    }
  }, [user]);

  // PLACE ORDER
  const handlePlaceOrder = async () => {
    try {
      if (!user) return toast.error("Please login first");
      if (!selectedAddress) return toast.error("Please add a delivery address");
      if (cartArray.length === 0) return toast.error("Your cart is empty");

      const orderPayload = {
        items: cartArray.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        address: selectedAddress._id,
      };

      if (paymentOption === "COD") {
        const { data } = await axios.post("/api/order/cod", orderPayload, {
          withCredentials: true,
        });
        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          navigate("/my-orders");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post("/api/order/stripe", orderPayload, {
          withCredentials: true,
        });
        if (data.success) {
          window.location.replace(data.url);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (products.length === 0) return null;

  return (
    <div className="flex flex-col md:flex-row mt-16">
      {/* CART SECTION */}
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart
          <span className="text-sm text-primary ml-2">
            {getCartCount()} Items
          </span>
        </h1>

        {cartArray.length === 0 ? (
          <div className="flex flex-col items-start gap-4">
            <p className="text-gray-500">Your cart is empty</p>
            <button
              onClick={() => navigate("/products")}
              className="flex items-center gap-2 text-primary font-medium hover:underline"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {cartArray.map((product) => (
              <div
                key={product._id}
                className="flex items-center gap-5 border-b py-4"
              >
                <img
                  src={product.image[0]}
                  alt={product.name}
                  className="w-20 h-20 object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold">{product.name}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <p>Qty:</p>
                    <select
                      value={cartItems[product._id]}
                      onChange={(e) =>
                        updateCartItem(product._id, Number(e.target.value))
                      }
                    >
                      {[...Array(9)].map((_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <p>
                  {currency}
                  {product.offerPrice * product.quantity}
                </p>
                <button onClick={() => removeFromCart(product._id)}>
                  <img src={assets.remove_icon} alt="remove" className="w-5" />
                </button>
              </div>
            ))}

            <button
              onClick={() => navigate("/products")}
              className="flex items-center gap-2 text-primary font-medium mt-6 hover:underline"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Continue Shopping
            </button>
          </>
        )}
      </div>

      {/* ORDER SUMMARY */}
      <div className="w-[350px] p-5 border ml-10">
        <h2 className="text-xl font-medium">Order Summary</h2>

        <div className="mt-4">
          <p className="text-sm font-medium">Delivery Address</p>
          {selectedAddress ? (
            <div className="text-gray-500 mt-2 text-sm space-y-0.5">
              <p>
                {selectedAddress.firstName} {selectedAddress.lastName}
              </p>
              <p>{selectedAddress.street}</p>
              <p>
                {selectedAddress.city}, {selectedAddress.state} -{" "}
                {selectedAddress.zipcode}
              </p>
              <p>{selectedAddress.country}</p>
              <p>{selectedAddress.phone}</p>
            </div>
          ) : (
            <p className="text-red-500 mt-2 text-sm">No address found</p>
          )}
          <button
            onClick={() => navigate("/add-address")}
            className="text-primary mt-2"
          >
            Change
          </button>
        </div>

        <div className="mt-4">
          <p className="text-sm font-medium">Payment Method</p>
          <select
            value={paymentOption}
            onChange={(e) => setPaymentOption(e.target.value)}
            className="w-full border p-2 mt-2"
          >
            <option value="COD">Cash On Delivery</option>
            <option value="Online">Online Payment</option>
          </select>
        </div>

        <div className="mt-4 space-y-2">
          <p>
            Subtotal: {currency}
            {getCartAmount()}
          </p>
          <p>
            Tax: {currency}
            {(getCartAmount() * 2) / 100}
          </p>
          <p className="font-semibold">
            Total: {currency}
            {getCartAmount() + (getCartAmount() * 2) / 100}
          </p>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full bg-primary text-white py-2 mt-4"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;
