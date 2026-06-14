import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import ProductCard from "../Component/ProductCard";
import { useNavigate } from "react-router-dom";

function AllProducts() {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const navigate = useNavigate();

  // Debug log
  useEffect(() => {
    console.log("Updated products:", products);
  }, [products]);

  // Handle product click
  const handleProductClick = (product) => {
    if (!product?.category || !product?._id) return;

    navigate(`/products/${product.category.toLowerCase()}/${product._id}`);
    window.scrollTo(0, 0);
  };

  // Filter products based on search
  useEffect(() => {
    if (searchQuery && searchQuery.length > 0) {
      setFilteredProducts(
        products.filter((product) =>
          product.name?.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      );
    } else {
      setFilteredProducts(products);
    }
  }, [products, searchQuery]);

  return (
    <div className="mt-16 flex flex-col">
      {/* Header */}
      <div className="flex flex-col items-start">
        <p className="text-2xl font-medium uppercase">All Products</p>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>

      {/* Content */}
      {filteredProducts.length === 0 ? (
        <p className="mt-10 text-gray-500 text-center">No products found</p>
      ) : (
        <div className="flex justify-center">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 
            gap-4 md:gap-6 mt-6 place-items-center"
          >
            {filteredProducts
              .filter((product) => product.inStock)
              .map((product) => (
                <div
                  key={product._id || product.id}
                  onClick={() => handleProductClick(product)}
                  className="cursor-pointer"
                >
                  <ProductCard product={product} />
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AllProducts;
