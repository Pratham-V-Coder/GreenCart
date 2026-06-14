import React, { useEffect } from "react";
import { useAppContext } from "../Context/AppContext";

function MyOrders() {
  const { currency, myOrders, setMyOrders, axios, user } = useAppContext(); // ✅ added setMyOrders

  const fetchMyOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/user", {
        withCredentials: true, // ✅ send JWT cookie
      });
      if (data.success) {
        setMyOrders(data.orders); // ✅ now works
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchMyOrders();
    }
  }, [user]); // ✅ dependency array added — prevents infinite loop

  return (
    <div className="mt-16 pb-16">
      <div className="flex flex-col items-end w-max mb-8">
        <p className="text-2xl font-medium uppercase">My Orders</p>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>

      {/* ✅ safe check: myOrders?.length */}
      {!myOrders || myOrders.length === 0 ? (
        <div className="flex items-center justify-center h-[60vh]">
          <p className="text-2xl font-medium text-gray-400">No orders yet</p>
        </div>
      ) : (
        myOrders.map((order, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg mb-8 p-5 max-w-4xl"
          >
            <div className="flex flex-col md:flex-row justify-between text-gray-400 mb-5">
              <span>Order Id: {order._id}</span>
              <span>Payment: {order.paymentType}</span>
              <span>
                Total Amount: {currency}
                {order.amount}
              </span>
            </div>

            {order.items.map((item, i) => (
              <div
                key={i}
                className={`flex flex-col md:flex-row md:items-center md:justify-between py-4 ${
                  order.items.length !== i + 1 && "border-b"
                }`}
              >
                <div className="flex items-center">
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <img
                      src={item.product.image[0]}
                      alt=""
                      className="w-16 h-16"
                    />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-lg font-medium text-gray-800">
                      {item.product.name}
                    </h2>
                    <p className="text-gray-500">
                      Category: {item.product.category}
                    </p>
                  </div>
                </div>

                <div className="text-primary text-sm md:text-base mt-3 md:mt-0 ml-8 flex flex-col justify-center">
                  <p>Quantity: {item.quantity}</p>
                  <p>Status: {order.status}</p>
                  <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>

                <p className="text-primary text-lg font-medium mt-2 md:mt-0">
                  Amount: {currency}
                  {item.product.offerPrice * item.quantity}
                </p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
