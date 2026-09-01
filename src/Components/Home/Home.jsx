import React from "react";
import Cards from "../Porducts/Cards/Cards";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import "./Home.css";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="home-sale-page">
      {/* Sale Hero Announcement */}
      <section className="sale-hero-banner">
        <div className="sale-hero-content">
          <div className="sale-badge-pill">
            <i className="fa-solid fa-fire"></i> {t.sale} 2026 • UP TO 60% OFF
          </div>
          <h1>Designer Sale & Seasonal Clearance</h1>
          <p>
            Exclusive limited-time savings across fashion, outerwear, luxury footwear, and designer essentials.
          </p>
          <div className="sale-hero-perks">
            <span><i className="fa-solid fa-truck-fast"></i> {t.freeShippingNotice}</span>
            <span><i className="fa-solid fa-shield-check"></i> 100% Genuine Brands</span>
            <span><i className="fa-solid fa-rotate-left"></i> 30-Day Free Returns</span>
          </div>
        </div>
      </section>

      {/* Sale Products Grid (Rendered once, zero repetition) */}
      <div className="sale-grid-wrapper">
        <Cards />
      </div>
    </div>
  );
}
