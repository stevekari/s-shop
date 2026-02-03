import React, { useState, useEffect } from "react";
import "./SingleItems.css";
import SmallCard from "../SmallCard/SmallCard";

export default function SingleItem() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("multi");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [priceHistoryVisible, setPriceHistoryVisible] = useState(false);
  const [descriptionVisible, setDescriptionVisible] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const images = [
    "https://plus.unsplash.com/premium_photo-1755164640557-fe767d03da8e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1755164640242-a756910295e7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1755164641094-3b00ad813362?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1755164641426-97ce4dcd0985?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  const colors = [
    {
      name: "Multi Pastel",
      value: "multi",
      light: "#0c4b98a0",
      dark: "#4169E1",
    },
    { name: "Navy Blue", value: "navy", light: "#1a237e", dark: "#0d47a1" },
    { name: "Coral Pink", value: "coral", light: "#FF6B6B", dark: "#FF4757" },
  ];

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const priceHistory = [19, 21, 22, 24, 27];

  useEffect(() => {
    // Load favorite status from localStorage
    const savedFavorite = localStorage.getItem("favorite_item_1");
    if (savedFavorite) setIsFavorite(JSON.parse(savedFavorite));
  }, []);

  const toggleFavorite = () => {
    const newFavoriteStatus = !isFavorite;
    setIsFavorite(newFavoriteStatus);
    localStorage.setItem("favorite_item_1", JSON.stringify(newFavoriteStatus));

    // Animation feedback
    const heartIcon = document.querySelector(".favorite-heart");
    if (heartIcon) {
      heartIcon.style.transform = "scale(1.3)";
      setTimeout(() => {
        heartIcon.style.transform = "scale(1)";
      }, 300);
    }
  };

  const handleAddToBag = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }

    setAddedToBag(true);

    // Add to cart logic here
    const cartItem = {
      id: 1,
      name: "Little Bird by Jools Oliver Multi",
      price: 19,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity,
      image: images[selectedImage],
    };

    // Save to localStorage or cart context
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    // Reset after animation
    setTimeout(() => {
      setAddedToBag(false);
    }, 2000);
  };

  const handleQuantityChange = (increment) => {
    setQuantity((prev) => {
      const newQuantity = increment ? prev + 1 : prev - 1;
      return Math.max(1, Math.min(10, newQuantity));
    });
  };

  return (
    <div className="SingleItem animate-fade-in">
      <div className="SingleItem_Imgs">
        <div className="main-image-container">
          <img
            src={images[selectedImage]}
            alt={`Product view ${selectedImage + 1}`}
            className="main-image"
          />
          {selectedImage === 0 && <div className="badge sale-badge">SALE</div>}
          <div className="image-nav">
            <button
              className="nav-btn prev-btn"
              onClick={() =>
                setSelectedImage(
                  (prev) => (prev - 1 + images.length) % images.length
                )
              }
              aria-label="Previous image"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              className="nav-btn next-btn"
              onClick={() =>
                setSelectedImage((prev) => (prev + 1) % images.length)
              }
              aria-label="Next image"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>

        <div className="thumbnail-container">
          {images.map((img, index) => (
            <div
              key={index}
              className={`thumbnail-wrapper ${
                selectedImage === index ? "active" : ""
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className="thumbnail"
              />
              {selectedImage === index && (
                <div className="thumbnail-indicator"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="SingleItem_Lists">
        <div className="Item-names slide-in-right">
          <div className="now-items-name">
            <div className="p_list">
              <p>
                Little Bird by Jools Oliver Multi{" "}
                <span className="Now price-animation">Now €19 - €27</span>
              </p>
              <p>
                Pastel Corduroy Borg Lined Hi-Top ...{" "}
                <span className="Was">Was €40 - €57</span>
              </p>
            </div>
            <div className="Fa-Icons">
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className="fa-solid fa-star"
                    style={{
                      color: star <= 4 ? "#FFD700" : "#E0E0E0",
                      animationDelay: `${star * 0.1}s`,
                    }}
                  ></i>
                ))}
                <span className="rating-text">4.8 (124 reviews)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="SingleItems_colors_but">
          <div className="Colors animate-slide-up">
            <span>Colour: </span>
            <h5>{colors.find((c) => c.value === selectedColor)?.name}</h5>
          </div>

          <div className="C_Cloth">
            {colors.map((color) => (
              <button
                key={color.value}
                className={`color-option ${
                  selectedColor === color.value ? "selected" : ""
                }`}
                onClick={() => setSelectedColor(color.value)}
                aria-label={`Select ${color.name} color`}
              >
                <span
                  className="color-dot"
                  style={{
                    background: `linear-gradient(135deg, ${color.light}, ${color.dark})`,
                    boxShadow:
                      selectedColor === color.value
                        ? `0 0 0 3px white, 0 0 0 6px ${color.dark}`
                        : "none",
                  }}
                ></span>
                <span className="color-name">{color.name}</span>
              </button>
            ))}
          </div>

          <div className="Sizes">
            <div className="S-Size">
              <p>Size:</p>
              <a href="/" className="size-guide-link">
                <i className="fa-solid fa-ruler"></i> Size Guide
              </a>
            </div>

            <div className="size-selector">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`size-option ${
                    selectedSize === size ? "selected" : ""
                  } ${size === "L" ? "popular" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                  {size === "L" && (
                    <span className="popular-badge">Most Popular</span>
                  )}
                </button>
              ))}
            </div>

            <div className="quantity-selector">
              <button
                className="qty-btn minus"
                onClick={() => handleQuantityChange(false)}
                aria-label="Decrease quantity"
              >
                <i className="fa-solid fa-minus"></i>
              </button>
              <span className="qty-display">{quantity}</span>
              <button
                className="qty-btn plus"
                onClick={() => handleQuantityChange(true)}
                aria-label="Increase quantity"
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>

            <div className="Butt_Icons">
              <button
                className={`add-to-bag-btn ${addedToBag ? "added" : ""}`}
                onClick={handleAddToBag}
                disabled={addedToBag}
              >
                {addedToBag ? (
                  <>
                    <i className="fa-solid fa-check"></i> Added to Bag!
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-shopping-bag"></i> ADD TO BAG
                  </>
                )}
              </button>

              <button
                className={`favorite-btn ${isFavorite ? "active" : ""}`}
                onClick={toggleFavorite}
                aria-label={
                  isFavorite ? "Remove from favorites" : "Add to favorites"
                }
              >
                <i
                  className={`fa-${
                    isFavorite ? "solid" : "regular"
                  } fa-heart favorite-heart`}
                ></i>
              </button>
            </div>

            <div className="shopping-benefits">
              <h4>
                <i className="fa-solid fa-award"></i>
                Why you'll love shopping with STEPHEN SHOP
              </h4>
              <ul>
                <li>✓ Free shipping on orders over €50</li>
                <li>✓ 30-day return policy</li>
                <li>✓ Secure payment</li>
                <li>✓ 24/7 customer support</li>
              </ul>
            </div>
          </div>

          <div
            className={`description-section ${
              descriptionVisible ? "expanded" : ""
            }`}
          >
            <div
              className="description-header"
              onClick={() => setDescriptionVisible(!descriptionVisible)}
            >
              <h3>Description</h3>
              <i
                className={`fa-solid fa-chevron-${
                  descriptionVisible ? "up" : "down"
                }`}
              ></i>
            </div>
            {descriptionVisible && (
              <div className="description-content">
                <p>
                  Step out in playful style with the Little Bird by Jools Oliver
                  Corduroy Hi-Top Trainer. These sneakers feature a soft
                  corduroy upper, comfortable borg lining, and a durable rubber
                  sole. Perfect for casual outings and everyday wear.
                </p>
                <ul>
                  <li>Premium corduroy material</li>
                  <li>Borg lined for extra comfort</li>
                  <li>Rubber sole for traction</li>
                  <li>Available in multiple colors</li>
                </ul>
              </div>
            )}
          </div>

          <div
            className={`price-history-section ${
              priceHistoryVisible ? "expanded" : ""
            }`}
          >
            <div
              className="price-history-header"
              onClick={() => setPriceHistoryVisible(!priceHistoryVisible)}
            >
              <h3>Price History</h3>
              <i
                className={`fa-solid fa-chevron-${
                  priceHistoryVisible ? "up" : "down"
                }`}
              ></i>
            </div>
            {priceHistoryVisible && (
              <div className="price-history-content">
                <div className="price-chart">
                  {priceHistory.map((price, index) => (
                    <div key={index} className="price-point">
                      <div className="price-dot"></div>
                      <span className="price-value">€{price}</span>
                      <span className="price-date">Month {index + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="current-price-highlight">
                  <strong>Current Price: €19</strong>
                  <span className="savings">You save: €21 (53%)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="recommended-section">
          <h3>Frequently Bought Together</h3>
          <SmallCard />
        </div>
      </div>
    </div>
  );
}
