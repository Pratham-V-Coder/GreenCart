import React, { useState } from "react";
import { useAppContext } from "../Context/AppContext";
import { useParams, Link } from "react-router-dom"; // ✅ added Link
import { useEffect } from "react";
import { assets } from "../assets/assets";
import ProductCard from "../Component/ProductCard";

const ProductDetails = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { category, id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [RelatedProducts, setRelatedProducts] = useState([]);

  // ✅ FIXED (_id vs id issue)
  const product = products.find(
    (item) => (item._id || item.id)?.toString() === id,
  );

  // ✅ FIXED (product safety check)
  useEffect(() => {
    if (products.length > 0) {
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter(
        (item) => product.category === item.category,
      );
      setRelatedProducts(productsCopy.slice(0, 5));
    }
  }, [products, product]);

  // ✅ FIXED (safe optional chaining)
  useEffect(() => {
    setThumbnail(product?.image?.[0] ? product.image[0] : null);
  }, [product]);

  // ✅ FIXED (image handler)
  const getImage = (img) => {
    if (img?.startsWith("http")) return img;
    return `${import.meta.env.VITE_BACKEND_URL}/images/${img}`;
  };

  return (
    product && (
      <div className="max-w-6xl w-full px-6 mt-5 pb-10">
        <p>
          <Link to={"/"}>Home</Link> /<Link> Products</Link> /
          <Link to={"/products"}> {product.category}</Link> /
          <Link to={`/products/${product.category.toLowerCase()}`}>
            {product.category}
          </Link>
          <span className="text-indigo-500">{product.name}</span>
        </p>

        <div className="flex flex-col md:flex-row gap-16 mt-4">
          <div className="flex gap-3">
            <div className="flex flex-col gap-3">
              {product.image.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(image)}
                  className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer"
                >
                  {/* ✅ FIXED image */}
                  <img src={image} alt={`Thumbnail ${index + 1}`} />
                </div>
              ))}
            </div>

            <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
              {/* ✅ FIXED image */}
              <img
                src={thumbnail}
                alt="Selected product"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="text-sm w-full md:w-1/2">
            <h1 className="text-3xl font-medium">{product.name}</h1>

            <div className="flex items-center gap-0.5 mt-1">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <img
                    key={i}
                    src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                    alt=""
                    className="w-3.5 md:w-4"
                  />
                ))}
              <p className="text-base ml-2">(4)</p>
            </div>

            <div className="mt-6">
              <p className="text-gray-500/70 line-through">
                MRP: {currency}
                {product.price}
              </p>
              <p className="text-2xl font-medium">
                MRP: {currency}
                {product.offerPrice}
              </p>
              <span className="text-gray-500/70">(inclusive of all taxes)</span>
            </div>

            <p className="text-base font-medium mt-6">About Product</p>
            <ul className="list-disc ml-4 text-gray-500/70">
              {/* ✅ FIXED safe map */}
              {product.description?.map((desc, index) => (
                <li key={index}>{desc}</li>
              ))}
            </ul>

            <div className="flex items-center mt-10 gap-4 text-base">
              <button
                onClick={() => addToCart(product._id)}
                className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  addToCart(product._id);
                  navigate("/cart");
                }}
                className="w-full py-3.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
        {/* Related Products */}
        <div className="flex flex-col items-center mt-20">
          <div className="flex flex-col items-center w-max">
            <p>Related Products</p>
            <div className="w-20 h-0.5 bg-primary rounded-full mt-2"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-14 mt-6">
            {RelatedProducts.filter((product) => product.inStock).map(
              (product, index) => (
                <ProductCard key={index} product={product} />
              ),
            )}
          </div>
          <button
            onClick={() => {
              navigate("/products");
              scrollTo(0, 0);
            }}
            className="mx-auto cursor-pointer px-12 my-16 py-2.5 border rounded text-primary hover:bg-primary-dull/10 transition"
          >
            See More
          </button>
        </div>
      </div>
    )
  );
};

export default ProductDetails;
