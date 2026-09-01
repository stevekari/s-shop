import React, { useState, useContext } from "react";
import { brandsData, products, productsWomen, productsMen } from "../../data";
import { CartContext } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import "./Brands.css";

export default function Brands() {
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [addedItems, setAddedItems] = useState({});

  const { addToCart } = useContext(CartContext);
  const { t } = useLanguage();

  // Combine products for brand showcase
  const allBrandProducts = [
    ...products.map((p) => ({ ...p, brand: "Next UK" })),
    ...productsWomen.map((p) => ({ ...p, brand: p.itemName.includes("Zara") ? "Zara" : p.itemName.includes("Ted Baker") ? "Ted Baker" : "Next UK" })),
    ...productsMen.map((p) => ({ ...p, brand: p.itemName.includes("Hugo") ? "Hugo Boss" : p.itemName.includes("Ralph") ? "Ralph Lauren" : "Nike" })),
  ];

  const filteredProducts = selectedBrand === "All"
    ? allBrandProducts.slice(0, 8)
    : allBrandProducts.filter((p) => p.brand.toLowerCase().includes(selectedBrand.toLowerCase()));

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product);
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));

    const cartIcon = document.querySelector(".Cart-Count, .cart-icon");
    if (cartIcon) {
      cartIcon.classList.add("animate-bounce");
      setTimeout(() => cartIcon.classList.remove("animate-bounce"), 1000);
    }

    setTimeout(() => {
      setAddedItems((prev) => {
        const next = { ...prev };
        delete next[product.id];
        return next;
      });
    }, 1500);
  };

  return (
    <div className="brands-page">
      {/* Hero Banner */}
      <section className="brands-hero">
        <div className="brands-hero-content">
          <span className="brands-badge">OFFICIAL PARTNER STORES</span>
          <h1>{t.brandsHeroTitle}</h1>
          <p>{t.brandsHeroDesc}</p>
          <div className="hero-highlights">
            <span><i className="fa-solid fa-certificate"></i> 100% Verified Authentic</span>
            <span><i className="fa-solid fa-tag"></i> Exclusive Brand Deals</span>
            <span><i className="fa-solid fa-truck-fast"></i> {t.freeShippingNotice}</span>
          </div>
        </div>
      </section>

      {/* Brands Directory Cards */}
      <div className="brands-container">
        <div className="section-title-wrap">
          <h2>Featured Brand Partners</h2>
          <p>Discover handpicked official designer labels available in our shop</p>
        </div>

        <div className="brands-grid">
          {brandsData.map((brand) => (
            <div
              key={brand.id}
              className={`brand-showcase-card ${
                selectedBrand === brand.name ? "selected" : ""
              }`}
              onClick={() => setSelectedBrand(brand.name)}
            >
              <div className="brand-banner-wrap">
                <img src={brand.banner} alt={brand.name} className="brand-banner-img" />
                <div className="brand-banner-overlay"></div>
                <div className="brand-discount-badge">{brand.discountText}</div>
              </div>

              <div className="brand-info-wrap">
                <div className="brand-logo-circle">
                  <img src={brand.logo} alt={brand.name} />
                </div>
                <div className="brand-meta">
                  <h3>{brand.name}</h3>
                  <span className="brand-tagline">{brand.tagline}</span>
                  <p className="brand-desc">{brand.description}</p>
                </div>

                <div className="brand-footer-row">
                  <span className="brand-count-pill">
                    <i className="fa-solid fa-boxes-stacked"></i> {brand.itemCount}
                  </span>
                  <button
                    type="button"
                    className="shop-brand-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBrand(brand.name);
                    }}
                  >
                    {t.viewDetails} <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Products Showcase */}
        <div className="brand-products-section">
          <div className="brand-filter-bar">
            <div>
              <h3>
                {selectedBrand === "All" ? "Featured Brand Products" : `${selectedBrand} Collection`}
              </h3>
              <p>Showing genuine items ready for immediate dispatch</p>
            </div>
            {selectedBrand !== "All" && (
              <button
                type="button"
                className="reset-brand-filter"
                onClick={() => setSelectedBrand("All")}
              >
                <i className="fa-solid fa-rotate-left"></i> Show All Brands
              </button>
            )}
          </div>

          <div className="brand-items-grid">
            {filteredProducts.map((item) => (
              <div key={item.id} className="brand-item-box">
                <div className="item-img-container">
                  <img src={item.imgPth} alt={item.itemName} />
                  <span className="item-brand-label">{item.brand || "Brand Exclusive"}</span>
                </div>

                <div className="item-details-container">
                  <h4>{item.itemName}</h4>
                  <p>{item.mes}</p>

                  <div className="item-price-bottom">
                    <div className="prices">
                      <span className="current">€{item.newPrice}</span>
                      {item.oldPrice && <span className="was">€{item.oldPrice}</span>}
                    </div>

                    <button
                      type="button"
                      className={`brand-add-btn ${addedItems[item.id] ? "added" : ""}`}
                      onClick={(e) => handleAddToCart(item, e)}
                    >
                      <i className={`fa-solid ${addedItems[item.id] ? "fa-check" : "fa-cart-plus"}`}></i>
                      <span>{addedItems[item.id] ? t.added : t.addToCart}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

