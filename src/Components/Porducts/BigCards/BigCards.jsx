import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./BigCards.css";

export default function BigCards({
  imgPth,
  itemName,
  id,
  price,
  discount,
  category,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();
  const cardRef = useRef(null);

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

  // Handle click with ripple effect
  const goToCheckout = (e) => {
    // Create ripple effect
    const card = cardRef.current;
    const ripple = document.createElement("span");
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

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

    // Navigate after animation
    setTimeout(() => {
      navigate("/checkout", {
        state: {
          id,
          itemName,
          imgPth,
          price,
          discount,
          category,
        },
      });
    }, 400);

    // Clean up ripple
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

        {/* Quick view button on hover */}
        {isHovered && <div className="quick-view-button">Quick View</div>}

        {/* Category tag */}
        {category && <div className="category-tag">{category}</div>}

        {/* Content container */}
        <div className="bigcard-content">
          <h3 className="bigcard-title">{itemName}</h3>

          {/* Price section */}
          <div className="price-section">
            {discount ? (
              <>
                <span className="current-price">
                  ${(price * (1 - discount / 100)).toFixed(2)}
                </span>
                <span className="original-price">${price.toFixed(2)}</span>
              </>
            ) : (
              <span className="current-price">${price?.toFixed(2)}</span>
            )}
          </div>

          {/* Rating stars (optional) */}
          <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < 4 ? "filled" : ""}`}>
                ★
              </span>
            ))}
            <span className="rating-count">(24)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
