import React, { useState, useEffect, useContext } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./SingleItems.css";
import SmallCard from "../SmallCard/SmallCard";
import { CartContext } from "../../../context/CartContext";
import { useLanguage } from "../../../context/LanguageContext";

export default function SingleItem() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, cart } = useContext(CartContext);
  const { t, translateProduct } = useLanguage();

  const passedProduct = location.state?.product;

  const defaultProduct = {
    id: 1,
    itemName: "Little Bird Corduroy Borg Trainer",
    mes: "Pastel Corduroy Borg Lined Hi-Top Sneakers with traction rubber sole.",
    newPrice: "19",
    oldPrice: "40",
    discount: "53",
    category: "Footwear",
    rating: 5,
    reviews: 124,
    imgPth: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=60",
  };

  const rawProduct = passedProduct || defaultProduct;
  const product = translateProduct(rawProduct);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("multi");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [priceHistoryVisible, setPriceHistoryVisible] = useState(false);
  const [descriptionVisible, setDescriptionVisible] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const images = [
    product.imgPth || "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&auto=format&fit=crop&q=60",
    "https://plus.unsplash.com/premium_photo-1755164640557-fe767d03da8e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
    "https://plus.unsplash.com/premium_photo-1755164640242-a756910295e7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
    "https://plus.unsplash.com/premium_photo-1755164641094-3b00ad813362?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0",
  ];

  const colors = [
    { name: "Multi Pastel", value: "multi", light: "#0c4b98a0", dark: "#4169E1" },
    { name: "Navy Blue", value: "navy", light: "#1a237e", dark: "#0d47a1" },
    { name: "Coral Pink", value: "coral", light: "#FF6B6B", dark: "#FF4757" },
  ];

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const priceHistory = [19, 21, 22, 24, 27];

  useEffect(() => {
    const savedFavorite = localStorage.getItem(`favorite_item_${product.id}`);
    if (savedFavorite) setIsFavorite(JSON.parse(savedFavorite));
  }, [product.id]);

  const toggleFavorite = () => {
    const newFavoriteStatus = !isFavorite;
    setIsFavorite(newFavoriteStatus);
    localStorage.setItem(`favorite_item_${product.id}`, JSON.stringify(newFavoriteStatus));

    const heartIcon = document.querySelector(".favorite-heart");
    if (heartIcon) {
      heartIcon.style.transform = "scale(1.3)";
      setTimeout(() => {
        heartIcon.style.transform = "scale(1)";
      }, 150);
    }
  };

  const handleAddToBag = () => {
    const cartProduct = {
      id: product.id,
      itemName: product.itemName,
      newPrice: product.newPrice,
      oldPrice: product.oldPrice,
      imgPth: images[selectedImage] || product.imgPth,
      category: product.category,
      size: selectedSize,
      color: selectedColor,
      qty: quantity,
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct);
    }

    setAddedToBag(true);

    const cartIcon = document.querySelector(".Cart-Count, .cart-icon");
    if (cartIcon) {
      cartIcon.classList.add("animate-bounce");
      setTimeout(() => cartIcon.classList.remove("animate-bounce"), 500);
    }

    setTimeout(() => {
      setAddedToBag(false);
    }, 1500);
  };

  const handleBuyNow = () => {
    handleAddToBag();
    navigate("/checkout");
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
            alt={product.itemName}
            className="main-image"
          />
          {product.discount && (
            <div className="badge sale-badge">{t.save} {product.discount}%</div>
          )}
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
                {product.itemName}{" "}
                <span className="Now price-animation">Now €{product.newPrice}</span>
              </p>
              <p>
                {product.mes}{" "}
                {product.oldPrice && (
                  <span className="Was">Was €{product.oldPrice}</span>
                )}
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
                    }}
                  ></i>
                ))}
                <span className="rating-text">4.9 (124 reviews)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="SingleItems_colors_but">
          <div className="Colors animate-slide-up">
            <span>{t.color}: </span>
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
              <p>{t.selectSize || "Select Size:"}</p>
              <span className="size-guide-tag">
                <i className="fa-solid fa-ruler"></i> {t.standardFit || "Standard Fit"}
              </span>
            </div>

            <div className="size-selector">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={`size-option ${
                    selectedSize === size ? "selected" : ""
                  } ${size === "M" ? "popular" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                  {size === "M" && (
                    <span className="popular-badge">Popular</span>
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

            {/* Action Buttons for Cart & Checkout */}
            <div className="SingleItem-Action-Buttons">
              <button
                className={`add-to-bag-btn ${addedToBag ? "added" : ""}`}
                onClick={handleAddToBag}
              >
                {addedToBag ? (
                  <>
                    <i className="fa-solid fa-check"></i> {t.added || "Added to Cart!"}
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-bag-shopping"></i> {t.addToCart} • €{(parseFloat(product.newPrice || "0") * quantity).toFixed(2)}
                  </>
                )}
              </button>

              <button
                type="button"
                className="buy-now-direct-btn"
                onClick={handleBuyNow}
                title="Proceed directly to Checkout"
              >
                <i className="fa-solid fa-bolt"></i> {t.buyNow || "Buy Now"}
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

            {cart.length > 0 && (
              <div className="cart-shortcut-notice">
                <i className="fa-solid fa-bag-shopping"></i>
                <span>You have <strong>{cart.length} item(s)</strong> in your bag.</span>
                <Link to="/checkout" className="view-cart-link">
                  {t.checkout} <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            )}

            <div className="shopping-benefits">
              <h4>
                <i className="fa-solid fa-award"></i>
                {t.whyLoveShopping || "Why you'll love shopping with STEPHEN SHOP"}
              </h4>
              <ul>
                <li>✓ {t.freeShippingNotice}</li>
                <li>✓ {t.returnPolicy || "30-day return policy"}</li>
                <li>✓ {t.instantInvoice || "Instant official invoice & receipt"}</li>
                <li>✓ {t.customerSupport || "24/7 customer support"}</li>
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
              <h3>{t.description || "Description"}</h3>
              <i
                className={`fa-solid fa-chevron-${
                  descriptionVisible ? "up" : "down"
                }`}
              ></i>
            </div>
            {descriptionVisible && (
              <div className="description-content">
                <p>
                  {product.mes || "Step out in style with high-end designer pieces. Premium materials and comfortable fit for everyday wear."}
                </p>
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
              <h3>{t.priceHistory || "Price History"}</h3>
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
                  <strong>Current Price: €{product.newPrice}</strong>
                  <span className="savings">{t.save} {product.discount || 50}%</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="recommended-section">
          <h3>{t.trendingNow || "Frequently Bought Together"}</h3>
          <SmallCard />
        </div>
      </div>
    </div>
  );
}
