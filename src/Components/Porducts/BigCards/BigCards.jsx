import React, { useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../../context/CartContext";
import "./BigCards.css";

export default function BigCards({
  imgPth,
  itemName,
  id,
  price,
  newPrice,
  oldPrice,
  mes,
  discount,
  category,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const displayPrice = (newPrice || price || "").toString().trim();

  // Handle image load
  const handleImageLoad = () => {
    setIsLoading(false);
    setImageError(false);
  };

  // Handle image error
  const handleImageError = () => {
    setIsLoading(false);
    setImageError(true);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();

    addToCart({
      id,
      itemName,
      newPrice: displayPrice,
      imgPth,
      mes,
      oldPrice,
      discount,
      category,
    });

    setIsAdded(true);

    const cartIcon = document.querySelector(".Cart-Count, .cart-icon");
    if (cartIcon) {
      cartIcon.classList.add("animate-bounce");
      setTimeout(() => cartIcon.classList.remove("animate-bounce"), 1000);
    }

    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  // Handle card click with ripple effect
  const goToCheckout = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const ripple = document.createElement("span");
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX ? e.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
    const y = e.clientY ? e.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.7);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      width: ${size}px;
      height: ${size}px;
      top: ${y}px;
      left: ${x}px;
      pointer-events: none;
      z-index: 10;
    `;

    card.appendChild(ripple);

    setTimeout(() => {
      navigate("/checkout", {
        state: {
          id,
          itemName,
          imgPth,
          price: displayPrice,
          newPrice: displayPrice,
          oldPrice,
          mes,
          discount,
          category,
        },
      });
    }, 400);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  // Fallback image
  const fallbackImage =
    "https://via.placeholder.com/400x600/1a1a1a/ffffff?text=Product+Image";

  return (
    <div
      className="bigcard-container"
      onClick={goToCheckout}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`View ${itemName} details`}
      onKeyDown={(e) => e.key === "Enter" && goToCheckout(e)}
    >
      <div className="bigcard">
        {/* Loading skeleton */}
        {isLoading && (
          <div className="bigcard-skeleton">
            <div className="skeleton-shimmer"></div>
          </div>
        )}

        {/* Image */}
        <img
          src={imageError ? fallbackImage : imgPth}
          alt={itemName}
          className={`bigcard-img ${isLoading ? "loading" : ""} ${
            imageError ? "error" : ""
          }`}
          loading="lazy"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />

        {/* Overlay with gradient */}
        <div className="bigcard-overlay"></div>

        {/* Discount badge */}
        {discount && <div className="discount-badge">-{discount}%</div>}

        {/* Category tag */}
        {category && <div className="category-tag">{category}</div>}

        {/* Content container */}
        <div className="bigcard-content">
          <h3 className="bigcard-title">{itemName}</h3>
          {mes && <p className="bigcard-mes">{mes}</p>}

          {/* Price section */}
          <div className="price-section">
            {displayPrice && (
              <span className="current-price">€{displayPrice}</span>
            )}
            {oldPrice && (
              <span className="original-price">€{oldPrice}</span>
            )}
          </div>

          {/* Rating stars */}
          <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < 4 ? "filled" : ""}`}>
                ★
              </span>
            ))}
            <span className="rating-count">(24)</span>
          </div>

          {/* Add to Cart button */}
          <div className="bigcard-actions">
            <button
              className={`bigcard-add-btn ${isAdded ? "added" : ""}`}
              onClick={handleAddToCart}
              type="button"
              aria-label={`Add ${itemName} to cart`}
            >
              <i
                className={`fa-solid ${
                  isAdded ? "fa-check" : "fa-cart-shopping"
                }`}
              ></i>
              <span>{isAdded ? "Added to Cart!" : "Add to Cart"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
