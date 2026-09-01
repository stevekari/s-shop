import React, { useState, useContext } from "react";
import { productsMen } from "../../../data";
import { CartContext } from "../../../context/CartContext";
import { useLanguage } from "../../../context/LanguageContext";
import "./Men.css";

export default function Men() {
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [favorites, setFavorites] = useState({});
  const [addedItems, setAddedItems] = useState({});
  const [quickView, setQuickView] = useState(null);
  const [modalQty, setModalQty] = useState(1);
  const [modalAdded, setModalAdded] = useState(false);

  const { addToCart } = useContext(CartContext);
  const { t } = useLanguage();

  const categories = ["All", "Suits", "Jackets", "Shirts", "Hoodies", "Pants", "Shoes", "Outerwear"];

  const filteredProducts = productsMen.filter((item) => {
    if (category === "All") return true;
    return item.category === category;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = parseFloat(a.newPrice) || 0;
    const priceB = parseFloat(b.newPrice) || 0;
    if (sortBy === "price-low") return priceA - priceB;
    if (sortBy === "price-high") return priceB - priceA;
    if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

  const openQuickView = (product) => {
    setModalQty(1);
    setModalAdded(false);
    setQuickView(product);
  };

  const handleModalAddToCart = (product) => {
    for (let i = 0; i < modalQty; i++) {
      addToCart(product);
    }
    setModalAdded(true);

    const cartIcon = document.querySelector(".Cart-Count, .cart-icon");
    if (cartIcon) {
      cartIcon.classList.add("animate-bounce");
      setTimeout(() => cartIcon.classList.remove("animate-bounce"), 1000);
    }

    setTimeout(() => {
      setModalAdded(false);
    }, 1500);
  };

  return (
    <div className="men-page">
      {/* Hero Banner */}
      <section className="men-hero">
        <div className="men-hero-content">
          <span className="hero-badge">MODERN ESSENTIALS 2026</span>
          <h1>{t.menHeroTitle}</h1>
          <p>{t.menHeroDesc}</p>
          <div className="hero-highlights">
            <span><i className="fa-solid fa-crown"></i> Tailored Cuts</span>
            <span><i className="fa-solid fa-shield-halved"></i> Durable Quality</span>
            <span><i className="fa-solid fa-truck-fast"></i> {t.freeShippingNotice}</span>
          </div>
        </div>
      </section>

      {/* Filter & Controls Bar */}
      <div className="men-container">
        <div className="collection-controls-bar">
          <div className="category-chips">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip-btn ${category === cat ? "active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat === "All" ? t.all : cat}
              </button>
            ))}
          </div>

          <div className="sort-wrapper">
            <label htmlFor="men-sort-select">{t.sortBy}:</label>
            <select
              id="men-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-dropdown"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="men-products-grid">
          {sortedProducts.map((product) => (
            <div className="product-item-card" key={product.id}>
              <div className="card-top-header">
                <span className="cat-tag">{product.category}</span>
                <button
                  type="button"
                  className={`card-fav-btn ${favorites[product.id] ? "active" : ""}`}
                  onClick={(e) => toggleFavorite(product.id, e)}
                  aria-label="Save to favorites"
                >
                  <i
                    className={
                      favorites[product.id]
                        ? "fa-solid fa-heart"
                        : "fa-regular fa-heart"
                    }
                  ></i>
                </button>
              </div>

              <div className="card-img-box" onClick={() => openQuickView(product)}>
                <img src={product.imgPth} alt={product.itemName} loading="lazy" />
                {product.discount && (
                  <span className="card-discount-badge">-{product.discount}%</span>
                )}
                <button
                  type="button"
                  className="quick-view-overlay-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openQuickView(product);
                  }}
                >
                  <i className="fa-solid fa-eye"></i> Quick View
                </button>
              </div>

              <div className="card-details-box">
                <h3 className="card-title">{product.itemName}</h3>
                <p className="card-desc">{product.mes}</p>

                <div className="card-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`fa-solid fa-star ${
                          i < (product.rating || 5) ? "filled" : ""
                        }`}
                      ></i>
                    ))}
                  </div>
                  <span className="reviews">({product.reviews || 40})</span>
                </div>

                <div className="card-price-row">
                  <div className="price-group">
                    <span className="new-price">€{product.newPrice}</span>
                    {product.oldPrice && (
                      <span className="old-price">€{product.oldPrice}</span>
                    )}
                  </div>
                  <span className="shipping-badge">🚚 Free Delivery</span>
                </div>

                <button
                  type="button"
                  className={`card-add-cart-btn ${
                    addedItems[product.id] ? "added" : ""
                  }`}
                  onClick={(e) => handleAddToCart(product, e)}
                >
                  <i
                    className={`fa-solid ${
                      addedItems[product.id] ? "fa-check" : "fa-cart-shopping"
                    }`}
                  ></i>
                  <span>
                    {addedItems[product.id] ? t.added : t.addToCart}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickView && (
        <div className="quick-view-modal" onClick={() => setQuickView(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="modal-close"
              onClick={() => setQuickView(null)}
              aria-label="Close modal"
              type="button"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="modal-body">
              <div className="modal-image-showcase">
                <div className="modal-image-wrapper">
                  <img src={quickView.imgPth} alt={quickView.itemName} />
                  {quickView.discount && (
                    <div className="modal-discount-tag">
                      -{quickView.discount}% OFF
                    </div>
                  )}
                </div>
                <div className="modal-stock-badge">
                  <span className="stock-pulse-dot"></span>
                  <span>In Stock • Ready to ship</span>
                </div>
              </div>

              <div className="modal-details">
                <div className="modal-header-meta">
                  <span className="modal-category-pill">
                    <i className="fa-solid fa-shield-halved"></i> {quickView.category}
                  </span>
                </div>

                <h2 className="modal-product-title">{quickView.itemName}</h2>

                <div className="modal-ratings-row">
                  <div className="modal-stars">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fa-solid fa-star filled"></i>
                    ))}
                  </div>
                  <span className="modal-score">4.9</span>
                  <span className="modal-reviews-count">
                    ({quickView.reviews || 55} verified reviews)
                  </span>
                </div>

                <div className="modal-price-box">
                  <div className="modal-price-display">
                    <span className="modal-new-price">€{quickView.newPrice}</span>
                    {quickView.oldPrice && (
                      <span className="modal-old-price">€{quickView.oldPrice}</span>
                    )}
                    {quickView.discount && (
                      <span className="modal-savings-tag">
                        Save {quickView.discount}%
                      </span>
                    )}
                  </div>
                  <p className="modal-tax-note">
                    <i className="fa-solid fa-circle-check"></i> VAT included • Free 30-Day returns
                  </p>
                </div>

                <p className="modal-description">{quickView.mes}</p>

                <div className="modal-actions-box">
                  <div className="modal-quantity-control">
                    <label className="qty-label">Quantity</label>
                    <div className="modal-qty-buttons">
                      <button
                        type="button"
                        onClick={() => setModalQty((prev) => Math.max(1, prev - 1))}
                        disabled={modalQty <= 1}
                      >
                        <i className="fa-solid fa-minus"></i>
                      </button>
                      <span className="qty-number">{modalQty}</span>
                      <button
                        type="button"
                        onClick={() => setModalQty((prev) => prev + 1)}
                      >
                        <i className="fa-solid fa-plus"></i>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`modal-add-to-cart ${modalAdded ? "added" : ""}`}
                    onClick={() => handleModalAddToCart(quickView)}
                  >
                    <i
                      className={`fa-solid ${
                        modalAdded ? "fa-check" : "fa-cart-shopping"
                      }`}
                    ></i>
                    <span>
                      {modalAdded
                        ? "Added to Cart!"
                        : `Add to Cart • €${(
                            parseFloat(quickView.newPrice || "0") * modalQty
                          ).toFixed(2)}`}
                    </span>
                  </button>
                </div>

                <div className="modal-trust-perks">
                  <div className="trust-perk-item">
                    <i className="fa-solid fa-truck-fast"></i>
                    <div>
                      <strong>Fast Delivery</strong>
                      <span>Dispatches in 24h</span>
                    </div>
                  </div>
                  <div className="trust-perk-item">
                    <i className="fa-solid fa-rotate-left"></i>
                    <div>
                      <strong>Free Returns</strong>
                      <span>Within 30 days</span>
                    </div>
                  </div>
                  <div className="trust-perk-item">
                    <i className="fa-solid fa-shield-check"></i>
                    <div>
                      <strong>Authentic Item</strong>
                      <span>100% Guaranteed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

