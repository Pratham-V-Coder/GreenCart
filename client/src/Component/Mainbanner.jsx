import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

function Mainbanner() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      {/* Background */}
      <img
        src={assets.main_banner_bg}
        alt="banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="banner"
        className="w-full md:hidden"
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-8 md:px-16 lg:px-24">
        {/* Heading */}
        <h1
          className="
          text-xl 
          sm:text-2xl 
          md:text-4xl 
          lg:text-5xl 
          font-bold 
          leading-snug 
          max-w-xs 
          sm:max-w-sm 
          md:max-w-xl
        "
        >
          Freshness You Can Trust, Savings You Will Love!
        </h1>

        {/* Buttons */}
        <div
          className="
          flex 
          flex-col sm:flex-row 
          gap-4 
          mt-6
        "
        >
          {/* Shop Now */}
          <Link
            to="/products"
            className="group flex items-center justify-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-dull transition rounded text-white text-sm sm:text-base"
          >
            Shop Now
            <img
              src={assets.white_arrow_icon}
              alt="arrow"
              className="w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>

          {/* Explore Deals */}
          <Link
            to="/products"
            className="group flex items-center justify-center gap-2 text-sm sm:text-base font-medium"
          >
            Explore Deals
            <img
              src={assets.black_arrow_icon}
              alt="arrow"
              className="w-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Mainbanner;
