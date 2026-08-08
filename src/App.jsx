import { useState } from "react";
import Home from "./pages/Home";
import NavBar from "./components/NavBar";
import { CounterContext } from "./components/counter";
// import AddToCart from "./components/AddToCart";
import { Route, Routes } from "react-router-dom";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import { cartContext } from "./components/cart";
import ShoppingCart from "./pages/ShoppingCart";

import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Signup from "./pages/SignUp";
import { Footer } from "./pages/Footer";

function App() {
  const [cartNo, setCartNo] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  return (
    <cartContext.Provider value={{ cartItems, setCartItems }}>
      <CounterContext.Provider value={{ cartNo, setCartNo }}>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route
            path="/ShoppingCart"
            element={
              <ProtectedRoute>
                <ShoppingCart />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer></Footer>
      </CounterContext.Provider>
    </cartContext.Provider>
  );
}

export default App;
