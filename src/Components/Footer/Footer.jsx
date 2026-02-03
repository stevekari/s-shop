import React, { useState } from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  const [selectedLanguage, setSelectedLanguage] = useState("EN");

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang);
  };

  return (
    <footer className="footer">
      {/* Social Networks Section */}
      <div className="footer-top">
        <p className="footer-title">Our Social Networks</p>
        <div className="social-icons">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <i className="fa-brands fa-x-twitter"></i>
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            <i className="fa-brands fa-tiktok"></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a
            href="https://pinterest.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pinterest"
          >
            <i className="fa-brands fa-pinterest"></i>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <i className="fa-brands fa-youtube"></i>
          </a>
        </div>
      </div>

      {/* Account & Language Section */}
      <div className="footer-middle">
        <Link to="/account" className="footer-item">
          <i className="fa-solid fa-user"></i>
          <div className="item-content">
            <h5>My Account</h5>
            <p>Sign in to your account</p>
          </div>
        </Link>

        <div className="footer-divider"></div>

        <div className="footer-item language-selector">
          <i className="fa-solid fa-globe"></i>
          <div className="item-content">
            <h5>Select Language</h5>
            <p>{selectedLanguage}</p>
          </div>
        </div>

        <div className="language-links">
          <button
            className={`lang-btn ${selectedLanguage === "EN" ? "active" : ""}`}
            onClick={() => handleLanguageChange("EN")}
          >
            EN
          </button>
          <button
            className={`lang-btn ${selectedLanguage === "ES" ? "active" : ""}`}
            onClick={() => handleLanguageChange("ES")}
          >
            ES
          </button>
        </div>
      </div>

      {/* Links Section */}
      <div className="footer-bottom">
        <div className="footer-column">
          <h3 className="column-title">Help</h3>
          <div className="footer-links">
            <Link to="/returns">Returns Information</Link>
            <Link to="/delivery">Delivery Information</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/recall">Product Recall</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="column-title">Privacy & Legal</h3>
          <div className="footer-links">
            <Link to="/privacy">Privacy and Cookie Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/cookies">Manually Manage Cookies</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="column-title">Departments</h3>
          <div className="footer-links">
            <Link to="/">Sale</Link>
            <Link to="/girls">Girls</Link>
            <Link to="/boys">Boys</Link>
            <Link to="/babys">Baby</Link>
            <Link to="/women">Women</Link>
            <Link to="/men">Men</Link>
            <Link to="/home">Home</Link>
            <Link to="/brands">Brands</Link>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="column-title">Other Services</h3>
          <div className="footer-links">
            <Link to="/media">Media & Press</Link>
            <Link to="/company">The Company</Link>
            <Link to="/careers">Careers@Stephen</Link>
            <Link to="/gift-cards">Gift Cards</Link>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-copyright">
        <p>&copy; 2025 Stephen Ltd. All rights reserved.</p>
        <div className="payment-methods">
          <i className="fa-brands fa-cc-visa"></i>
          <i className="fa-brands fa-cc-mastercard"></i>
          <i className="fa-brands fa-cc-paypal"></i>
          <i className="fa-brands fa-cc-amex"></i>
        </div>
      </div>
    </footer>
  );
}
