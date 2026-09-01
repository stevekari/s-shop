import { useState } from "react";
import "./App.css";

import Navbar from "./Components/Headers/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import SingleItem from "./Components/Porducts/SingleItem/SingleItem";
import Girls from "./Components/Items/Girls/Girls";
import Boys from "./Components/Items/Boys/Boys";
import Women from "./Components/Items/Women/Women";
import Men from "./Components/Items/Men/Men";
import Baby from "./Components/Items/Baby/Baby";
import Brands from "./Components/Brands/Brands";
import Login from "./Components/Login/Login";
import Account from "./Components/Account/Account";
import Receipt from "./Components/Account/Receipt";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import CheckOut from "./Components/Cart/checkout/CheckOut";
import CartProvider from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { Success } from "./Components/payments/Success/Success";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <div className="NB">
              <Navbar />
            </div>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Home />} />
              <Route path="/girls" element={<Girls />} />
              <Route path="/new-season" element={<Girls />} />
              <Route path="/character-shop" element={<Girls />} />
              <Route path="/boys" element={<Boys />} />
              <Route path="/women" element={<Women />} />
              <Route path="/men" element={<Men />} />
              <Route path="/baby" element={<Baby />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/login" element={<Login />} />
              <Route path="/account" element={<Account />} />
              <Route path="/receipts" element={<Account />} />
              <Route path="/receipt/:orderId" element={<Receipt />} />
              <Route path="/single" element={<SingleItem />} />
              <Route path="/product/:id" element={<SingleItem />} />
              <Route path="/cart" element={<CheckOut />} />
              <Route path="/checkout" element={<CheckOut />} />
              <Route path="/checkout/:id" element={<CheckOut />} />
              <Route path="/success" element={<Success />} />
            </Routes>
            <br />
            <br />
            <Footer />
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
