import React from "react";
import Mainbanner from "../Component/Mainbanner.jsx";
import Categories from "../Component/Categories.jsx";
import Bestseller from "../Component/Bestseller.jsx";
import BottomBanner from "../Component/BottomBanner.jsx";
import NewsLetter from "../Component/NewsLetter.jsx";

const Home = () => {
  return (
    <div className="mt-10">
      <Mainbanner />
      <Categories />
      <Bestseller />
      <BottomBanner />
      <NewsLetter /> 
    </div>
  );
};

export default Home;
