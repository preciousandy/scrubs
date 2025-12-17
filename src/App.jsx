import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SearchProvider } from "./context/SearchContext";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Menproducts from "./components/Products/Menproducts";
import Womenproducts from "./components/Products/Womenproducts";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";
import BackToTop from "./components/BackToTop/BackToTop";

import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Success from "./pages/Success";
import ProductDetail from "./pages/ProductDetail";

import AOS from "aos";
import "aos/dist/aos.css";

// ✅ Error Boundary to catch silent crashes
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error caught by boundary:", error, info);
    this.setState({ error });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center p-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-red-600 mb-6">Something went wrong!</h1>
            <p className="text-xl text-gray-700 mb-4">The app crashed. Check console for details.</p>
            <pre className="bg-gray-900 text-white p-6 rounded-xl text-left overflow-auto max-w-4xl mx-auto">
              {this.state.error?.toString()}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="mt-8 bg-teal-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-teal-700"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ✅ Home page-only content component
const HomePageContent = ({ handleOrderPopup, addToCart, cart }) => (
  <>
    <Hero handleOrderPopup={handleOrderPopup} />
    <Menproducts addToCart={addToCart} cart={cart} />
    <TopProducts handleOrderPopup={handleOrderPopup} />
    <Banner />
    <Subscribe />
    <Womenproducts addToCart={addToCart} cart={cart} />
    <Testimonials />
  </>
);

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
  const [cart, setCart] = React.useState([]);
  const [cartOpen, setCartOpen] = React.useState(false);

  const handleOrderPopup = () => setOrderPopup(!orderPopup);
  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      if (prevCart.some((item) => item.id === product.id)) return prevCart;
      return [...prevCart, product];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 400,
      easing: "ease-in-sine",
      delay: 50,
    //   once: true,
    });
    AOS.refresh();
  }, []);

  return (
    <ErrorBoundary>
      <SearchProvider>
        <Router>
          <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 min-h-screen">
            <Navbar
              handleOrderPopup={handleOrderPopup}
              cartCount={cart.length}
              cart={cart}
              openCart={openCart}
              closeCart={closeCart}
              cartOpen={cartOpen}
              removeFromCart={removeFromCart}
            />

            <Routes>
              <Route
                path="/"
                element={
                  <HomePageContent
                    handleOrderPopup={handleOrderPopup}
                    addToCart={addToCart}
                    cart={cart}
                  />
                }
              />
              <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/success" element={<Success />} />
              <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            </Routes>

            <Footer />
            <BackToTop />
            <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
          </div>
        </Router>
      </SearchProvider>
    </ErrorBoundary>
  );
};

export default App;