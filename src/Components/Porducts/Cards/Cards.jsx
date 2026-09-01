import React, { useContext, useEffect, useState } from "react";
import { products } from "../../../data";
import "./Cards.css";
import { CartContext } from "../../../context/CartContext";
import { useLanguage } from "../../../context/LanguageContext";

export default function Cards() {
  const [loaded, setLoaded] = useState(false);
  const [favorites, setFavorites] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);
  const [quickView, setQuickView] = useState(null);
  const [addedItems, setAddedItems] = useState({});
  const [modalQty, setModalQty] = useState(1);
  const [modalAdded, setModalAdded] = useState(false);

  const { addToCart } = useContext(CartContext);
  const { t, translateProduct } = useLanguage();

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || {};
    setFavorites(savedFavorites);

    setLoaded(true);
  }, []);

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    const updated = { ...favorites };

    updated[id] ? delete updated[id] : (updated[id] = true);

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));

    const heartIcon = e.currentTarget.querySelector("i");
    if (heartIcon) {
      heartIcon.style.transform = "scale(1.3)";
      setTimeout(() => (heartIcon.style.transform = "scale(1)"), 150);
    }
  };

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product);

    setAddedItems((prev) => ({ ...prev, [product.id]: true }));

    const cartIcon = document.querySelector(".Cart-Count, .cart-icon");
    if (cartIcon) {
      cartIcon.classList.add("animate-bounce");
      setTimeout(() => cartIcon.classList.remove("animate-bounce"), 500);
    }

    setTimeout(() => {
      setAddedItems((prev) => {
        const next = { ...prev };
        delete next[product.id];
        return next;
      });
    }, 1500);
  };

  const getPriceColor = (discount) => {
    if (discount > 30) return "#ff3838";
    if (discount > 15) return "#ff9f1a";
    return "#ff4757";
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

  const openQuickView = (product) => {
    setModalQty(1);
    setModalAdded(false);
    setQuickView(product);
  };

  return (
    <div className="cards-container">
      <div className={`cards-grid ${loaded ? "loaded" : ""}`}>
        {products.map((product, index) => {
          const tp = translateProduct(product);
          return (
            <div
              className="card-item"
              key={product.id || index}
              style={{ animationDelay: `${index * 0.05}s` }}
              onMouseEnter={() => setHoveredCard(product.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card Header */}
              <div className="card-header">
                <span className="item-category">
                  <i className="fa-solid fa-tag"></i>
                  {tp.category || t.sale}
                </span>

                <div className="card-header-actions">
                  <button
                    type="button"
                    className={`header-action-btn cart-action ${
                      addedItems[product.id] ? "added" : ""
                    }`}
                    title={
                      addedItems[product.id] ? t.added : t.addToCart
                    }
                    aria-label={`Add ${tp.itemName} to cart`}
                    onClick={(e) => handleAddToCart(tp, e)}
                  >
                    <i
                      className={`fa-solid ${
                        addedItems[product.id]
                          ? "fa-check"
                          : "fa-cart-shopping"
                      }`}
                    ></i>
                  </button>

                  <button
                    type="button"
                    className={`header-action-btn heart-action ${
                      favorites[product.id] ? "active" : ""
                    }`}
                    title={
                      favorites[product.id]
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    aria-label="Wishlist"
                    onClick={(e) => toggleFavorite(product.id, e)}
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
              </div>

              {product.tag && (
                <div
                  className="product-tag"
                  style={{ backgroundColor: product.tagColor || "#ff4757" }}
                >
                  {product.tag}
                </div>
              )}

              <div className="card-image-container">
                <div className="image-loader">
                  <div className="loader-spinner"></div>
                </div>

                <img
                  src={product.imgPth}
                  alt={tp.itemName}
                  className="card-image"
                  loading="lazy"
                  onLoad={(e) => {
                    e.target.classList.add("loaded");
                    e.target.previousElementSibling.style.display = "none";
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/300x300?text=Product+Image";
                    e.target.classList.add("error");
                  }}
                />

                <div className="image-overlay">
                  <button
                    type="button"
                    className="quick-view-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      openQuickView(tp);
                    }}
                  >
                    <i className="fa-solid fa-eye"></i> {t.quickView}
                  </button>
                </div>

                {hoveredCard === product.id && (
                  <div className="hover-indicator">
                    <span className="hover-dot"></span>
                    <span className="hover-dot"></span>
                    <span className="hover-dot"></span>
                  </div>
                )}
              </div>

              <div className="card-content">
                <h3 className="item-name">{tp.itemName}</h3>
                <p className="item-description">{tp.mes}</p>

                <div className="rating-section">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`fa-solid fa-star ${
                          i < (product.rating || 4) ? "filled" : ""
                        }`}
                      ></i>
                    ))}
                  </div>
                  <span className="rating-count">
                    ({product.reviews || 24})
                  </span>
                </div>

                <div className="price-container">
                  <div className="price-wrapper">
                    {product.oldPrice && (
                      <span className="old-price">€{product.oldPrice}</span>
                    )}

                    <span
                      className="new-price"
                      style={{ color: getPriceColor(product.discount || 0) }}
                    >
                      €{product.newPrice}
                    </span>

                    {product.shipping && (
                      <span className="shipping-free">🚚 {t.free}</span>
                    )}
                  </div>

                  {product.discount && (
                    <span
                      className="discount-badge"
                      style={{
                        backgroundColor: getPriceColor(product.discount),
                        transform:
                          hoveredCard === product.id
                            ? "scale(1.1)"
                            : "scale(1)",
                      }}
                    >
                      -{product.discount}%
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className={`add-to-cart-btn ${
                    addedItems[product.id] ? "added" : ""
                  }`}
                  onClick={(e) => handleAddToCart(tp, e)}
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
          );
        })}
      </div>

      {/* Modern Shopping Card Quick View Modal */}
      {quickView && (
        <div className="quick-view-modal" onClick={() => setQuickView(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view ${quickView.itemName}`}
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
              {/* Product Gallery Section */}
              <div className="modal-image-showcase">
                <div className="modal-image-wrapper">
                  <img
                    src={quickView.imgPth}
                    alt={quickView.itemName}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x400?text=Product+Image";
                    }}
                  />
                  {quickView.discount && (
                    <div className="modal-discount-tag">
                      -{quickView.discount}% OFF
                    </div>
                  )}
                </div>
                <div className="modal-stock-badge">
                  <span className="stock-pulse-dot"></span>
                  <span>{t.inStockReady}</span>
                </div>
              </div>

              {/* Product Details & Purchase Section */}
              <div className="modal-details">
                <div className="modal-header-meta">
                  <span className="modal-category-pill">
                    <i className="fa-solid fa-bolt"></i>
                    {quickView.category || t.sale}
                  </span>
                  <button
                    type="button"
                    className={`modal-wishlist-btn ${
                      favorites[quickView.id] ? "active" : ""
                    }`}
                    onClick={(e) => toggleFavorite(quickView.id, e)}
                    aria-label="Save to wishlist"
                  >
                    <i
                      className={
                        favorites[quickView.id]
                          ? "fa-solid fa-heart"
                          : "fa-regular fa-heart"
                      }
                    ></i>
                  </button>
                </div>

                <h2 className="modal-product-title">{quickView.itemName}</h2>

                {/* Rating & Review info */}
                <div className="modal-ratings-row">
                  <div className="modal-stars">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`fa-solid fa-star ${
                          i < (quickView.rating || 4) ? "filled" : ""
                        }`}
                      ></i>
                    ))}
                  </div>
                  <span className="modal-score">4.9</span>
                  <span className="modal-reviews-count">
                    ({quickView.reviews || 28} reviews)
                  </span>
                </div>

                {/* Price Box */}
                <div className="modal-price-box">
                  <div className="modal-price-display">
                    <span className="modal-new-price">
                      €{quickView.newPrice}
                    </span>
                    {quickView.oldPrice && (
                      <span className="modal-old-price">
                        €{quickView.oldPrice}
                      </span>
                    )}
                    {quickView.discount && (
                      <span className="modal-savings-tag">
                        {t.save} {quickView.discount}%
                      </span>
                    )}
                  </div>
                  <p className="modal-tax-note">
                    <i className="fa-solid fa-circle-check"></i> {t.vatIncluded}
                  </p>
                </div>

                {/* Product Description */}
                <div className="modal-desc-box">
                  <h4>{t.description}</h4>
                  <p className="modal-description">
                    {quickView.mes ||
                      quickView.description ||
                      "Designed with superior comfort and premium breathable materials."}
                  </p>
                </div>

                {/* Quantity & Add to Cart Controls */}
                <div className="modal-actions-box">
                  <div className="modal-quantity-control">
                    <label className="qty-label">{t.quantity}</label>
                    <div className="modal-qty-buttons">
                      <button
                        type="button"
                        onClick={() =>
                          setModalQty((prev) => Math.max(1, prev - 1))
                        }
                        disabled={modalQty <= 1}
                        aria-label="Decrease quantity"
                      >
                        <i className="fa-solid fa-minus"></i>
                      </button>
                      <span className="qty-number">{modalQty}</span>
                      <button
                        type="button"
                        onClick={() => setModalQty((prev) => prev + 1)}
                        aria-label="Increase quantity"
                      >
                        <i className="fa-solid fa-plus"></i>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`modal-add-to-cart ${
                      modalAdded ? "added" : ""
                    }`}
                    onClick={() => handleModalAddToCart(quickView)}
                  >
                    <i
                      className={`fa-solid ${
                        modalAdded ? "fa-check" : "fa-cart-shopping"
                      }`}
                    ></i>
                    <span>
                      {modalAdded
                        ? t.added
                        : `${t.addToCart} • €${(
                            parseFloat(
                              String(quickView.newPrice || "0").replace(
                                /[^0-9.]/g,
                                ""
                              )
                            ) * modalQty ||
                            parseFloat(quickView.newPrice || "0") * modalQty
                          ).toFixed(2)}`}
                    </span>
                  </button>
                </div>

                {/* Trust Perks Grid */}
                <div className="modal-trust-perks">
                  <div className="trust-perk-item">
                    <i className="fa-solid fa-truck-fast"></i>
                    <div>
                      <strong>{t.freeDelivery}</strong>
                      <span>24h Dispatch</span>
                    </div>
                  </div>
                  <div className="trust-perk-item">
                    <i className="fa-solid fa-rotate-left"></i>
                    <div>
                      <strong>{t.returnPolicy}</strong>
                      <span>30-Day Guarantee</span>
                    </div>
                  </div>
                  <div className="trust-perk-item">
                    <i className="fa-solid fa-shield-check"></i>
                    <div>
                      <strong>Secure Shopping</strong>
                      <span>256-Bit SSL protection</span>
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