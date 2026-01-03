// src/components/Products/WomenProducts.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

const API_BASE_URL = "https://api.hisandhers-scrubs.com/product/api";
const IMAGE_BASE_URL = "https://api.hisandhers-scrubs.com/uploads/"; 
const PRODUCTS_PER_PAGE = 8;

const WomenProducts = ({ addToCart, cart, showAll = false }) => {
  const [selectedImg, setSelectedImg] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

 
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
       
        const response = await fetch(
          `${API_BASE_URL}?page=${currentPage}&per_page=${PRODUCTS_PER_PAGE}&category_id=2`
        );
        const data = await response.json();

        if (data.status === "success") {
          
          setProducts(prev => (currentPage === 1 ? data.data.products : [...prev, ...data.data.products]));
          setPagination(data.data.pagination);
          setError(null);
        } else {
          setError("Failed to load products");
        }
      } catch (err) {
        setError("Error connecting to server");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage]);

  const handleLoadMore = () => {
    if (pagination && pagination.has_next && !loading) {
      setCurrentPage(prevPage => prevPage + 1);
    }
  };


  if (loading && products.length === 0) {
    return <div className="text-center py-20 text-lg">Loading Women's Scrubs...</div>;
  }


  if (error && products.length === 0) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  return (
    <div id="womenproducts" className="mt-14 mb-12 relative">
      <div className="container">
      
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Selling Women's Scrubs
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Women's Scrubs
          </h1>
        </div>

   
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
          {products.map((data) => {
            const inCart = cart.some((item) => item.product_id === data.product_id);
            const isHovered = hoveredId === data.product_id;
            
            
            const mainImg = data.product_image_1 ? `${IMAGE_BASE_URL}${data.product_image_1}` : "";
            const hoverImg = data.product_image_2 ? `${IMAGE_BASE_URL}${data.product_image_2}` : mainImg;
            const currentImg = isHovered ? hoverImg : mainImg;

            return (
              <div
                key={data.product_id}
                className="w-full space-y-3 bg-white dark:bg-gray-800 p-3 rounded-xl shadow hover:shadow-lg transition-all"
                data-aos="fade-up"
              >
               
                <div className="relative overflow-hidden rounded-md group">
                  <img
                    src={currentImg}
                    alt={data.product_title}
                    className="h-[220px] w-full object-cover cursor-pointer transition-all duration-500 ease-in-out transform hover:scale-110"
                    onMouseEnter={() => setHoveredId(data.product_id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedImg(currentImg)}
                  />
                </div>

            
                <Link to={`/product/${data.product_id}`} className="block text-center">
                  <h3 className="font-semibold line-clamp-1">{data.product_title}</h3>
                  <p className="text-xs text-gray-500 uppercase">
                    {data.product_size || "Standard Fit"}
                  </p>

                  <div className="flex items-center justify-center gap-1 my-1">
                    <FaStar className="text-yellow-400 text-sm" />
                    <span className="text-sm">4.5</span>
                  </div>

                  <p className="font-bold text-primary">
                    ${parseFloat(data.product_price).toFixed(2)}
                  </p>
                </Link>

               
                <button
                  onClick={() => addToCart({
                    id: data.product_id,
                    product_id: data.product_id,
                    title: data.product_title,
                    price: data.product_price,
                    img: mainImg,
                    size: data.product_size,
                    category: "Women's Scrubs"
                  })}
                  disabled={inCart}
                  className={`w-full font-semibold py-2 rounded-full text-sm transition-transform active:scale-95 ${
                    inCart
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-primary to-secondary text-white hover:brightness-110"
                  }`}
                >
                  {inCart ? "Added ✓" : "Add to Cart"}
                </button>
              </div>
            );
          })}
        </div>

    
        {!showAll && pagination?.has_next && (
          <div className="text-center mt-10">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="bg-primary hover:bg-secondary text-white font-medium py-2 px-8 rounded-full transition-all disabled:opacity-50"
            >
              {loading ? "Loading..." : "View More Women Scrubs"}
            </button>
          </div>
        )}

    
        {pagination && (
          <div className="text-center mt-4 text-sm text-gray-600">
            Showing {products.length} of {pagination.total_rows} products
          </div>
        )}

      
        {selectedImg && (
          <div
            className="fixed inset-0 bg-black/90 flex justify-center items-center z-[100] p-4"
            onClick={() => setSelectedImg(null)}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute -top-12 right-0 text-white text-4xl hover:text-red-500 transition-colors"
              >
                <IoClose />
              </button>
              <img
                src={selectedImg}
                alt="Product Full View"
                className="max-h-[85vh] max-w-full rounded-lg shadow-2xl border-2 border-white/20"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WomenProducts;
