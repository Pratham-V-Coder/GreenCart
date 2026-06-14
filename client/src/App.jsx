import React, { useEffect } from "react";
import { useAppContext } from "./Context/AppContext";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./Component/Navbar.jsx";
import Footer from "./Component/Footer";
import Login from "./Component/Login";

import Home from "./Pages/Home";
import AllProducts from "./Pages/AllProducts";
import ProductDetails from "./Pages/ProductDetails";
import ProductCategory from "./Pages/ProductCategory";
import Cart from "./Pages/Cart";
import AddAddress from "./Pages/AddAddress";
import MyOrders from "./Pages/MyOrders";

import SellerLogin from "./Pages/Seller/SellerLogin";
import SellerLayout from "./Pages/Seller/SellerLayout";
import AddProduct from "./Pages/Seller/AddProduct";
import ProductList from "./Pages/Seller/ProductList";
import Orders from "./Pages/Seller/Orders";
import Loading from "./Component/Loading.jsx";
import Contact from "./Pages/Contact.jsx";

function App() {
  const location = useLocation();
  const { showUserLogin, isSeller } = useAppContext();

  const isSellerPath = location.pathname.startsWith("/seller");

  return (
    <div className="text-default min-h-screen text-gray-700 bg-white">
      <Toaster position="top-center" />

      {!isSellerPath && <Navbar />}

      {showUserLogin && <Login />}

      <div className={isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}>
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/products/:category/:id"
            element={<ProductDetails />}
          />{" "}
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/loader" element={<Loading />} />
          <Route path="/my-orders" element={<MyOrders />} />
          {/* Seller Routes */}
          <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route path="product-list" element={<ProductList />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>

      {!isSellerPath && <Footer />}
    </div>
  );
}

export default App;
