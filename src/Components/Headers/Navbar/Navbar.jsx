import React, { useState, useEffect, useContext } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { CartContext } from "../../../context/CartContext";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { cart } = useContext(CartContext)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle mobile menu toggle
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when clicking a link
  const handleLinkClick = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`Navbar-Header ${isScrolled ? "scrolled" : ""}`}>
      <div className="Containers">
        {/* Top Bar */}
        <div className="Top-Bar">
          <p>Free shipping on orders over €50</p>
        </div>

        {/* Main Navbar */}
        <div className="Navbar-Container">
          {/* Mobile Menu Toggle */}
          <button className="Mobile-Menu-Toggle" onClick={toggleMobileMenu}>
            <i
              className={`fa-solid ${isMobileMenuOpen ? "fa-times" : "fa-bars"
                }`}
            ></i>
          </button>

          {/* Logo */}
          <div className="Logo-Container">
            <h1 className="Logo">Stephen Shop</h1>
          </div>

          {/* Search Bar */}
          <div className="Input-Sec">
            <input
              type="text"
              placeholder="Search for anything here..."
              aria-label="Search products"
            />
            <button className="Search-Button" aria-label="Search">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>

          {/* Desktop Icons */}
          <div className="Icons">
            <button className="Icon-Button" aria-label="Wishlist">
              <i className="fa-regular fa-heart"></i>
              <span className="Icon-Label">Wishlist</span>
            </button>
            <Link to="/login">
              <button className="Icon-Button" aria-label="Account">
                <i className="fa-regular fa-user"></i>
                <span className="Icon-Label">Account</span>
              </button>
            </Link>
            <Link to="/checkout">
              <button className="Icon-Button" aria-label="Cart">
                <i className="fa-solid fa-bag-shopping"></i>
                <span className="Icon-Label">Cart</span>
                <span className="Cart-Count">{cart.length}</span>
              </button>
            </Link>
            <Link to="/checkout">
              <button className="Checkout-Button">CheckOut</button>
            </Link>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className={`Links ${isMobileMenuOpen ? "mobile-open" : ""}`}>
          <Link to="/" className="sales" onClick={handleLinkClick}>
            Sale
          </Link>
          <Link to="/girls" onClick={handleLinkClick}>
            Girls
          </Link>
          <Link to="/boys" onClick={handleLinkClick}>
            Boys
          </Link>
          <Link to="/baby" onClick={handleLinkClick}>
            Baby
          </Link>
          <Link to="/women" onClick={handleLinkClick}>
            Women
          </Link>
          <Link to="/men" onClick={handleLinkClick}>
            Men
          </Link>
          <Link to="/" onClick={handleLinkClick}>
            Home
          </Link>
          <Link to="/brands" onClick={handleLinkClick}>
            Brands
          </Link>
        </nav>

        {/* Mobile Search Overlay */}
        <div
          className={`Mobile-Search-Overlay ${isMobileMenuOpen ? "active" : ""
            }`}
        >
          <div className="Mobile-Search">
            <input type="text" placeholder="Search for anything here..." />
            <button className="Search-Button">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
