// src/pages/ProductDetail.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ALL_PRODUCTS } from "../data/productsData";
import { IoClose } from "react-icons/io5";  // ← Added for close button

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = ALL_PRODUCTS.find(p => p.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(product?.img || "");
  const [fullscreenImg, setFullscreenImg] = useState(null);  // ← New state for modal

  if (!product) {
    return (
      <div className="text-center py-32 text-4xl text-gray-800">
        Product not found
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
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

        <div className="">
          <h2 className="flex justify-center text-bold text-xl font-bold pb-20"> View Products Styles and Details </h2>
          <p> Here is the product details, so you can see all the information about the product. </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Photos */}
          <div>
            {/* Main Photo — Click to open fullscreen */}
            <img
              src={selectedImage}
              alt={product.title}
              className="w-full h-[600px] object-cover rounded-2xl shadow-2xl cursor-pointer"
              onClick={() => setFullscreenImg(selectedImage)}  // ← Opens modal
            />

            {/* Thumbnail */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              {[product.img, product.hoverImg || product.img].filter(Boolean).map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`View ${i + 1}`}
                  onClick={() => setSelectedImage(img)}
                  className={`h-32 object-cover rounded-xl cursor-pointer border-2 transition-all ${
                    selectedImage === img ? "border-gray-100" : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">{product.title}</h1>
            <p className="text-2xl font-bold text-primary mb-8">${product.price}</p>

            <div className="mb-10">
              <p className="text-xl font-semibold mb-4">Color</p>
              <p className="text-2xl font-bold">{product.color}</p>
            </div>

            <div className="mb-10">
              <p className="text-xl font-semibold mb-4">Size</p>
              <div className="grid text-xs grid-cols-4 gap-4">
                {["XS", "S", "M", "L", "XL", "XXL", "3XL"].map(size => (
                  <button key={size} className="py-4 border-2 border-gray-400 rounded-xl font-bold hover:bg-gray-300 hover:border-gray-400 transition">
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
                {product.description || "Premium medical scrub with modern fit and comfort. Made with high-quality fabric for all-day wear."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FULLSCREEN MODAL — EXACTLY LIKE YOUR MEN PAGE */}
      {fullscreenImg && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">
          <div className="relative">
            <button
              onClick={() => setFullscreenImg(null)}
              className="absolute -top-10 right-0 text-white text-3xl bg-red-600 rounded-full p-1"
            >
              <IoClose />
            </button>
            <img
              src={fullscreenImg}
              alt="Product Full View"
              className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg border-4 border-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;