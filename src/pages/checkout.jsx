// src/pages/CheckoutPage.jsx
import React, { useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { motion } from "framer-motion";

const CheckoutPage = ({ cart, setCart }) => {
  const [paymentMethod, setPaymentMethod] = useState("paypal");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [wireTransferFile, setWireTransferFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // FIXED: Safe total calculation — prevents toFixed error
  const total = Number(
    cart.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0)
  );

  const handleOrderSuccess = () => {
    setPaymentSuccess(true);
    setCart([]);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setWireTransferFile(file);
    }
  };

  const handleSubmitProof = async () => {
    if (!wireTransferFile) {
      alert("Please select a proof file first");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("proof", wireTransferFile);
    formData.append("total", total.toFixed(2));
    formData.append("items", JSON.stringify(cart.map(item => ({
      title: item.title || "Product",
      price: parseFloat(item.price) || 0
    }))));

    try {
      const response = await fetch("https://api.hisandhers-scrubs.com/backend/controllers/send_wire_proof_email.php", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        alert("Proof submitted successfully! We'll process your order soon.");
        setCart([]);
        setPaymentSuccess(true);
      } else {
        alert("Error: " + result.message);
      }
    } catch (err) {
      alert("Upload failed. Please try again.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 text-center p-6">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-green-600 mb-4"
        >
          ✅ Order Received!
        </motion.h1>
        <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-md">
          {paymentMethod === "paypal"
            ? "Thank you! Your payment has been processed successfully."
            : "Thank you! We've received your proof. We'll process your order soon."}
        </p>
        <a
          href="/"
          className="px-6 py-3 bg-primary text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4 sm:px-8 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Cart Summary */}
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Order Summary</h2>

          {cart.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No items in your cart.</p>
          ) : (
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {cart.map((item) => {
                const imageSrc =
                  item.image || item.img || item.imageUrl || item.picture || "/placeholder.png";

                return (
                  <li key={item.id} className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={imageSrc}
                        alt={item.title || "Product"}
                        className="w-14 h-14 object-cover rounded-md border border-gray-300 dark:border-gray-700"
                      />
                      <div>
                        <p className="font-semibold dark:text-white text-gray-800">
                          {item.title || "Unnamed Product"}
                        </p>
                      </div>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      ${parseFloat(item.price || 0).toFixed(2)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="mt-4 flex justify-between text-lg font-semibold dark:text-white">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Options */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Payment Method</h2>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            {["paypal", "wire"].map((method) => (
              <label
                key={method}
                className={`flex items-center gap-2 px-6 py-3 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === method
                    ? "border-primary bg-primary/10 shadow-md"
                    : "border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="form-radio text-primary"
                />
                <span className="font-medium capitalize">
                  {method === "paypal" ? "PayPal" : "Wire Transfer"}
                </span>
              </label>
            ))}
          </div>

          {/* PayPal */}
          {paymentMethod === "paypal" && (
            <PayPalScriptProvider
              options={{
                "client-id": "AbBXAUwMFH-ISFQByCrrZ9V7_N8r41mEMj1WhOQDKDo8nKPFHIno3gPYXNFTlg2v7FHgrj1oShO9Tg2",
                currency: "USD"
              }}
            >
              <PayPalButtons
                style={{ layout: "vertical" }}
                createOrder={(data, actions) =>
                  actions.order.create({
                    purchase_units: [{ amount: { value: total.toFixed(2) } }],
                  })
                }
                onApprove={(data, actions) => actions.order.capture().then(handleOrderSuccess)}
                onError={(err) => alert("Payment failed: " + err)}
              />
            </PayPalScriptProvider>
          )}

          {/* Wire Transfer */}
          {paymentMethod === "wire" && (
            <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-lg text-gray-700 dark:text-gray-300">
              <p className="mb-4">
                To pay via <strong>Wire Transfer</strong>, send to:
                <br />
                <strong>Bank:</strong> Chase Bank
                <br />
                <strong>Account Name:</strong> His & Hers Scrubs LLC
                <br />
                <strong>Routing:</strong> 021000021
                <br />
                <strong>Acct No:</strong> 1234567890
              </p>

              <div className="mt-6">
                <p className="font-semibold mb-3">Upload Proof of Payment</p>
                <div className="flex items-center gap-4">
                  <label className="flex-1 bg-gray-100 dark:bg-gray-700 border-2 border-dashed border-gray-400 dark:border-gray-600 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <p className="text-gray-600 dark:text-gray-300">
                      {wireTransferFile ? wireTransferFile.name : "Click to select file (PDF or Image)"}
                    </p>
                  </label>

                  {wireTransferFile && (
                    <button
                      onClick={handleSubmitProof}
                      disabled={uploading}
                      className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg shadow hover:opacity-90 transition disabled:opacity-50"
                    >
                      {uploading ? "Submitting..." : "Submit Proof"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default CheckoutPage;