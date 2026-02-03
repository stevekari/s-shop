import { useState } from "react";
import "./App.css";

import Navbar from "./Components/Headers/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import SingleItem from "./Components/Porducts/SingleItem/SingleItem";
import Girls from "./Components/Items/Girls/Girls";
import Boys from "./Components/Items/Boys/Boys";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import CheckOut from "./Components/Cart/checkout/CheckOut";
import CartProvider from "./context/CartContext";
import { Success } from "./Components/payments/Success/Success";


function App() {

  return (
    <CartProvider>

      <BrowserRouter>
        <div className="NB">
          <Navbar />
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/girls" element={<Girls />} />
          <Route path="/boys" element={<Boys />} />
          <Route path="/single" element={<SingleItem />} />
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="/checkout/:id" element={<CheckOut />} />
          <Route path="/success" element={<Success />} />

        </Routes>
        <br />
        <br />
        <Footer />
      </BrowserRouter>

    </CartProvider>
  );
}

export default App;
