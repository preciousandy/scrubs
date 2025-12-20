// src/components/Products/TopProducts.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { TOP_TRENDING_STYLES } from "../../data/productsData";

const PRODUCTS_PER_LOAD = 2;

const TopProducts = ({ handleOrderPopup }) => {
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_LOAD);
  const [selectedImg, setSelectedImg] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const visibleProducts = TOP_TRENDING_STYLES.slice(0, visibleCount);
  const hasMore = visibleCount < TOP_TRENDING_STYLES.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + PRODUCTS_PER_LOAD);
  };

  return (
    <div>
      <div className="container">
        <div id="trendingproducts" className="text-left mb-24">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Rated Products for you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Where Style Meets Substance. Introducing the Athleisure Scrub.
          </h1>
          <p data-aos="fade-up" className="text-sm text-gray-400">
            From Joggers to Tailored V-Necks, the hottest styles are here. Experience the ultimate blend of street-style comfort and clinical functionality, now featuring eco-friendly and antimicrobial-enhanced fabrics.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
          {visibleProducts.map((data) => {
            const isHovered = hoveredId === data.id;
            const currentImg = isHovered && data.hoverImg ? data.hoverImg : data.img;

            return (
              <div
                key={data.id}
                data-aos="zoom-in"
                className="rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px]"
              >
                {/* Image — click for fullscreen */}
                <div className="h-[100px] relative">
                  <img
                    src={currentImg}
                    alt={data.title}
                    className="max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                    // onMouseEnter={() => setHoveredId(data.id)}
                    // onMouseLeave={() => setHoveredId(null)}
                  />
                  {/* Overlay for fullscreen */}
                  <div
                    className="absolute inset-0"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedImg(currentImg);
                    }}
                  />
                </div>

                {/* Title & Description — clickable to detail */}
                <Link to={`/product/${data.id}`} className="block p-4 text-center">
                  <div className="w-full flex items-center justify-center gap-1">
                    <FaStar className="text-yellow-500" />
                    <FaStar className="text-yellow-500" />
                    <FaStar className="text-yellow-500" />
                    <FaStar className="text-yellow-500" />
                  </div>
                  <h1 className="text-xl font-bold">{data.title}</h1>
                  <p className="text-gray-800 dark:text-white group-hover:text-white duration-300 text-sm line-clamp-2">
                    {data.description}
                  </p>
                </Link>

                {/* Order Now button */}
                <div className="p-4 text-center">
                  <button
                    className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleOrderPopup();
                    }}
                  >
                    {/* Order Now */}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="text-center mt-10">
            <button
              onClick={handleLoadMore}
              className="bg-secondary hover:bg-primary transition-all duration-300 text-white font-medium py-2 px-6 rounded-full"
            >
              More Top Styles →
            </button>
          </div>
        )}

        {/* Message when all loaded */}
        {!hasMore && (
          <div className="text-center mt-10 text-gray-500 dark:text-gray-400">
            You've viewed all top styles.
          </div>
        )}

        {/* Fullscreen Modal */}
        {selectedImg && (
          <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">
            <div className="relative">
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute -top-10 right-0 text-white text-3xl bg-red-600 rounded-full p-1"
              >
                <IoClose />
              </button>
              <img
                src={selectedImg}
                alt="Product Full View"
                className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg border-4 border-white"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopProducts;