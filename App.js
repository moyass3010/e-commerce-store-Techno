import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import OrderSuccess from "./pages/OrderSuccess";
import Checkout from "./pages/Checkout";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";



function App() {
  return (
  
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product-card" element={<ProductCard />} />
        </Routes>
        <Footer />
        <ToastContainer position="bottom-right" />
      </Router>
    </CartProvider>
  );
}

export default App;
