import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SmallCard.css";
import { productsm } from "../../../data";

export default function SmallCard() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [visibleCards, setVisibleCards] = useState(4);
  const navigate = useNavigate();

  useEffect(() => {
    // Animation trigger
    const timer = setTimeout(() => setLoaded(true), 100);

    // Responsive card count
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(3);
      } else {
        setVisibleCards(4);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleCardClick = (product) => {
    navigate(`/product/${product.id}`, {
      state: {
        product: product,
      },
    });
  };

  const handleQuickView = (product, e) => {
    e.stopPropagation();
    // Dispatch event for quick view modal
    const event = new CustomEvent("quickView", { detail: product });
    window.dispatchEvent(event);
  };

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    // Add to favorites logic here
    const favorites = JSON.parse(localStorage.getItem("favorites")) || {};
    if (favorites[id]) {
      delete favorites[id];
    } else {
      favorites[id] = true;
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));

    // Animation feedback
    const heartIcon = e.currentTarget.querySelector("i");
    heartIcon.style.transform = "scale(1.3)";
    setTimeout(() => {
      heartIcon.style.transform = "scale(1)";
    }, 300);
  };

  return (
    <div className="SmallCard-Container">
      <div className={`SmallCard ${loaded ? "loaded" : ""}`}>
        {productsm.slice(0, visibleCards).map((product, index) => (
          <div
            className="SmallCard-Names"
            key={product.id || index}
            onClick={() => handleCardClick(product)}
            onMouseEnter={() => setHoveredCard(product.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{ animationDelay: `${index * 0.1}s` }}
            role="button"
            tabIndex={0}
            aria-label={`View ${product.itemName} details`}
            onKeyDown={(e) => e.key === "Enter" && handleCardClick(product)}
          >
            <div className="card-image-container">
              <div className="image-loader">
                <div className="loader-spinner"></div>
              </div>
              <img
                src={product.imgPth}
                alt={product.itemName}
                className="card-image"
                loading="lazy"
                onLoad={(e) => {
                  e.target.classList.add("loaded");
                  e.target.previousElementSibling.style.display = "none";
                }}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150?text=Product";
                  e.target.classList.add("error");
                }}
              />

              {product.discount && (
                <div className="discount-badge">-{product.discount}%</div>
              )}

              {hoveredCard === product.id && (
                <div className="card-overlay">
                  <button
                    className="quick-view-btn"
                    onClick={(e) => handleQuickView(product, e)}
                    aria-label={`Quick view ${product.itemName}`}
                  >
                    <i className="fa-solid fa-eye"></i>
                  </button>
                  <button
                    className="favorite-btn"
                    onClick={(e) => toggleFavorite(product.id, e)}
                    aria-label={
                      product.isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                  >
                    <i className="fa-regular fa-heart"></i>
                  </button>
                </div>
              )}

              {product.tag && <div className="product-tag">{product.tag}</div>}
            </div>

            <div className="card-content">
              <h3 className="Mes">{product.itemName || product.mes}</h3>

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
                <span className="review-count">({product.reviews || 12})</span>
              </div>

              <div className="price-section">
                {product.oldPrice && (
                  <span className="old-price">€{product.oldPrice}</span>
                )}
                <span className="Price">€{product.newPrice}</span>

                {product.shipping && (
                  <span className="shipping-free">🚚 Free</span>
                )}
              </div>

              <div className="card-actions">
                <button
                  className="add-to-cart-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Add to cart logic here
                    const event = new CustomEvent("addToCart", {
                      detail: product,
                    });
                    window.dispatchEvent(event);
                  }}
                  aria-label={`Add ${product.itemName} to cart`}
                >
                  <i className="fa-solid fa-cart-shopping"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {productsm.length > visibleCards && (
        <button
          className="view-more-btn"
          onClick={() =>
            setVisibleCards((prev) => Math.min(prev + 4, productsm.length))
          }
        >
          View More <i className="fa-solid fa-chevron-down"></i>
        </button>
      )}
    </div>
  );
}
