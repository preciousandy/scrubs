// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoClose } from "react-icons/io5";

const API_BASE_URL = "https://api.hisandhers-scrubs.com/api";
const IMAGE_BASE_URL = "https://api.hisandhers-scrubs.com/uploads/";


const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [fullscreenImg, setFullscreenImg] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");

  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/single/${id}`);
        const data = await response.json();

        if (data.status === "success") {
          setProduct(data.data.product);
       
          if (data.data.product.product_image_1) {
            setSelectedImage(`${IMAGE_BASE_URL}${data.data.product.product_image_1}`);
          }
          setError(null);
        } else {
          setError(data.message || "Product not found");
        }
      } catch (err) {
        setError("Error loading product");
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

 
  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-2xl text-gray-800 dark:text-white">Loading product...</p>
        </div>
      </div>
    );
  }

  
  if (error || !product) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-2xl text-red-500 mb-4">{error || "Product not found"}</p>
          <button
            onClick={() => navigate(-1)}
            className="text-primary font-bold text-lg hover:underline"
          >
            ← Back to collection
          </button>
        </div>
      </div>
    );
  }

  
  const productImages = [
    product.product_image_1,
    product.product_image_2,
    product.product_image_3,
    product.product_image_4
  ]
    .filter(Boolean)
    .map(img => `${IMAGE_BASE_URL}${img}`);

  const handleAddToCart = () => {
    addToCart({
      id: product.product_id,
      product_id: product.product_id,
      title: product.product_title,
      price: product.product_price,
      img: productImages[0],
      size: selectedSize,
      category: product.category_name
    });
  };

  
  const stripHtml = (html) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-800 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-primary font-bold text-lg flex items-center gap-2 hover:underline"
        >
          ← Back to collection
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Photos */}
          <div>
            {/* Main Photo — Click to open fullscreen */}
            <img
              src={selectedImage}
              alt={product.product_title}
              className="w-full h-[600px] object-cover rounded-2xl shadow-2xl cursor-pointer"
              onClick={() => setFullscreenImg(selectedImage)}
            />

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              {productImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`View ${i + 1}`}
                  onClick={() => setSelectedImage(img)}
                  className={`h-32 object-cover rounded-xl cursor-pointer border-2 transition-all ${
                    selectedImage === img ? "border-primary" : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              {product.product_title}
            </h1>
            <p className="text-2xl font-bold text-primary mb-8">
              ${parseFloat(product.product_price).toFixed(2)}
            </p>

            <div className="mb-10">
              <p className="text-xl font-semibold mb-4">Category</p>
              <p className="text-lg text-gray-800 dark:text-white">
                {product.category_name}
              </p>
            </div>

            <div className="mb-10">
              <p className="text-xl font-semibold mb-4">Size</p>
              <div className="grid text-xs grid-cols-4 gap-4">
                {["XS", "S", "M", "L", "XL", "XXL", "3XL"].map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 border-2 rounded-xl font-bold transition ${
                      selectedSize === size
                        ? "bg-primary text-white border-primary"
                        : "border-gray-400 hover:bg-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-primary text-white py-6 rounded-xl font-bold text-2xl hover:bg-orange-300 shadow-xl transition"
            >
              Add to Cart
            </button>

            <div className="mt-12">
              <h2 className="text-3xl font-bold mb-6">Description</h2>
              <p className="text-lg text-gray-800 text-sm dark:text-white leading-relaxed">
                {stripHtml(product.product_long_description) || 
                 stripHtml(product.product_short_description) ||
                 "Premium medical scrub with modern fit and comfort. Made with high-quality fabric for all-day wear."}
              </p>
            </div>

            {/* Additional Info */}
            {product.product_quantity && (
              <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <span className="font-semibold">Availability:</span> In Stock
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FULLSCREEN MODAL */}
      {fullscreenImg && (
        <div 
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
          onClick={() => setFullscreenImg(null)}
        >
          <div className="relative">
            <button
              onClick={() => setFullscreenImg(null)}
              className="absolute -top-10 right-0 text-white text-3xl bg-red-600 rounded-full p-1 hover:bg-red-700"
            >
              <IoClose />
            </button>
            <img
              src={fullscreenImg}
              alt="Product Full View"
              className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg border-4 border-white"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
