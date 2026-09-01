import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { currentLang, changeLanguage, t, languages } = useLanguage();

  return (
    <footer className="footer">
      {/* Social Networks Section */}
      <div className="footer-top">
        <p className="footer-title">{t.ourSocialNetworks}</p>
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
            <h5>{t.myAccount}</h5>
            <p>{t.ordersAndReceipts}</p>
          </div>
        </Link>

        <div className="footer-divider"></div>

        <div className="footer-item language-selector">
          <i className="fa-solid fa-globe"></i>
          <div className="item-content">
            <h5>{t.switchLanguage}</h5>
            <p>{languages.find(l => l.code === currentLang)?.label || currentLang}</p>
          </div>
        </div>

        <div className="language-links">
          {languages.map((l) => (
            <button
              key={l.code}
              className={`lang-btn ${currentLang === l.code ? "active" : ""}`}
              onClick={() => changeLanguage(l.code)}
              title={l.label}
            >
              <span>{l.flag}</span> {l.code}
            </button>
          ))}
        </div>
      </div>

      {/* Links Section */}
      <div className="footer-bottom">
        <div className="footer-column">
          <h3 className="column-title">{t.help}</h3>
          <div className="footer-links">
            <Link to="/returns">{t.returnsInfo}</Link>
            <Link to="/delivery">{t.deliveryDetails}</Link>
            <Link to="/contact">{t.contactUs}</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="column-title">{t.privacyLegal}</h3>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">{t.termsConditions}</Link>
            <Link to="/accessibility">Accessibility</Link>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="column-title">{t.departments}</h3>
          <div className="footer-links">
            <Link to="/">{t.sale}</Link>
            <Link to="/girls">{t.girls}</Link>
            <Link to="/boys">{t.boys}</Link>
            <Link to="/baby">{t.baby}</Link>
            <Link to="/women">{t.women}</Link>
            <Link to="/men">{t.men}</Link>
            <Link to="/brands">{t.brands}</Link>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="column-title">Stephen Shop</h3>
          <div className="footer-links">
            <Link to="/company">About Us</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/gift-cards">Gift Cards</Link>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-copyright">
        <p>&copy; 2026 Stephen Shop Ltd. {t.allRightsReserved}</p>
        <div className="payment-methods">
          <i className="fa-brands fa-cc-visa"></i>
          <i className="fa-brands fa-cc-mastercard"></i>
          <i className="fa-brands fa-cc-paypal"></i>
          <i className="fa-brands fa-cc-amex"></i>
          <i className="fa-brands fa-apple-pay"></i>
          <i className="fa-brands fa-google-pay"></i>
        </div>
      </div>
    </footer>
  );
}
