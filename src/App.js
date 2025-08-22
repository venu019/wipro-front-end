import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ItemsPage from "./Components/Additems";
import HomePage from "./Components/Home";
import Navbar from "./Components/Navbar";
import Footer from "./Components/footer";
import MenuPage from "./Components/menupage";
import OrdersPage from "./Components/orders";
import CartPage from "./Components/Cart";
import KitchenPage from "./Components/kitchen";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/additems" element={<ItemsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/kitchen" element={<KitchenPage />} />
          {/* Add more routes as needed */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
