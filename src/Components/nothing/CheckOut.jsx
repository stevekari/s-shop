import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Checkout.css";
import { products, productsm } from "../../../data";
import { productColors, productImages, productSizes } from "../../../prod";

// Skeleton Loader
const CheckoutSkeleton = () => (
  <div className="checkout-skeleton">
    <div className="skeleton-image-gallery"></div>
    <div className="skeleton-content">
      <div className="skeleton-title"></div>
      <div className="skeleton-price"></div>
      <div className="skeleton-options"></div>
      <div className="skeleton-button"></div>
    </div>
  </div>
);

export default function CheckOuts({ addToCart }) {
  const [size, setSize] = useState("");
  const [color, setColor] = useState("multi-pastel");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showAddToCartConfirmation, setShowAddToCartConfirmation] =
    useState(false);
  const [productDetails, setProductDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [zoomImage, setZoomImage] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [stock, setStock] = useState(15);
  const [discount, setDiscount] = useState(25);
  const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const zoomRef = useRef(null);
  const mainImageRef = useRef(null);
  const addToCartTimeoutRef = useRef(null);

  useEffect(() => {
    // Fetch product details
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const productData =
          productsm.find((p) => p.id === Number(id)) || productsm[0];
        setProductDetails(productData);

        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFavorite(favorites.includes(Number(id)));

    return () => {
      if (addToCartTimeoutRef.current) {
        clearTimeout(addToCartTimeoutRef.current);
      }
    };
  }, [id]);

  useEffect(() => {
    const stockInterval = setInterval(() => {
      setStock((prev) => Math.max(0, prev - Math.floor(Math.random() * 2)));
    }, 30000);

    return () => clearInterval(stockInterval);
  }, []);

  const handleAddToCart = () => {
    if (!size) {
      showNotification("Please select a size first!", "error");
      return;
    }

    const cartItem = {
      id: productDetails?.id || Number(id),
      name: "Little Bird by Jools Oliver Multi",
      price: 19,
      size,
      color: productColors.find((c) => c.id === color)?.name || "Multi Pastel",
      quantity,
      image: productImages[selectedImage],
      discount,
    };

    addToCart(cartItem);

    setShowAddToCartConfirmation(true);
    showNotification("Added to cart successfully!", "success");

    const addButton = document.querySelector(".add-to-cart-btn");
    if (addButton) {
      addButton.classList.add("added");
      setTimeout(() => {
        addButton.classList.remove("added");
      }, 2000);
    }

    addToCartTimeoutRef.current = setTimeout(() => {
      setShowAddToCartConfirmation(false);
    }, 3000);
  };

  const handleImageZoom = (e) => {
    if (!zoomImage || !mainImageRef.current) return;

    const { left, top, width, height } =
      mainImageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomPosition({ x, y });
  };

  const toggleFavorite = () => {
    const newFavoriteStatus = !isFavorite;
    setIsFavorite(newFavoriteStatus);

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (newFavoriteStatus) {
      favorites.push(Number(id));
    } else {
      const index = favorites.indexOf(Number(id));
      if (index > -1) favorites.splice(index, 1);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));

    const heartIcon = document.querySelector(".favorite-btn i");
    if (heartIcon) {
      heartIcon.style.transform = "scale(1.3)";
      setTimeout(() => {
        heartIcon.style.transform = "scale(1)";
      }, 300);
    }

    showNotification(
      newFavoriteStatus ? "Added to favorites!" : "Removed from favorites",
      "info"
    );
  };

  const handleQuantityChange = (increment) => {
    setQuantity((prev) => {
      const newQuantity = increment ? prev + 1 : prev - 1;
      return Math.max(1, Math.min(10, newQuantity));
    });
  };

  const showNotification = (message, type = "info") => {
    const notification = document.createElement("div");
    notification.className = `checkout-notification ${type}`;
    notification.innerHTML = `
      <i class="fa-solid fa-${
        type === "success" ? "check" : type === "error" ? "exclamation" : "info"
      }"></i>
      <span>${message}</span>
    `;

    document.querySelector(".Checkout-Container")?.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 10);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  const calculatePrice = () => {
    const basePrice = 19;
    const discountedPrice = basePrice - (basePrice * discount) / 100;
    return {
      original: basePrice,
      discounted: discountedPrice,
      savings: basePrice - discountedPrice,
    };
  };

  const priceDetails = calculatePrice();

  if (isLoading) {
    return <CheckoutSkeleton />;
  }

  return (
    <div className="Checkout-Page">
      {/* Breadcrumb Navigation */}
      <nav className="checkout-breadcrumb">
        <button onClick={() => navigate(-1)} className="back-btn">
          <i className="fa-solid fa-arrow-left"></i> Back
        </button>
        <div className="breadcrumb-links">
          <span onClick={() => navigate("/")}>Home</span>
          <i className="fa-solid fa-chevron-right"></i>
          <span onClick={() => navigate("/products")}>Products</span>
          <i className="fa-solid fa-chevron-right"></i>
          <span className="current">Little Bird by Jools Oliver</span>
        </div>
      </nav>

      <div className="Checkout-Container">
        {/* Product Badges */}
        <div className="product-badges">
          {discount > 0 && (
            <span className="discount-badge animate-pulse">
              -{discount}% OFF
            </span>
          )}
          {stock <= 5 && (
            <span className="stock-badge">
              <i className="fa-solid fa-bolt"></i> Low Stock: {stock} left
            </span>
          )}
          <span className="free-shipping-badge">
            <i className="fa-solid fa-truck"></i> Free Shipping
          </span>
        </div>

        <div className="Checkout-imgs">
          <div
            className="main-image-container"
            onMouseEnter={() => setZoomImage(true)}
            onMouseLeave={() => setZoomImage(false)}
            onMouseMove={handleImageZoom}
          >
            <div className="main-image-wrapper">
              <img
                ref={mainImageRef}
                src={productImages[selectedImage]}
                alt="Little Bird by Jools Oliver Multi"
                className="main-image"
              />
              {zoomImage && (
                <div
                  className="image-zoom"
                  style={{
                    backgroundImage: `url(${productImages[selectedImage]})`,
                    backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  }}
                ></div>
              )}
              <button
                className="zoom-toggle"
                onClick={() => setZoomImage(!zoomImage)}
                aria-label="Toggle zoom"
              >
                <i
                  className={`fa-solid fa-${
                    zoomImage ? "search-minus" : "search-plus"
                  }`}
                ></i>
              </button>
            </div>
          </div>

          <div className="thumbnail-gallery">
            {productImages.map((img, index) => (
              <div
                key={index}
                className={`thumbnail-item ${
                  selectedImage === index ? "active" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={img} alt={`View ${index + 1}`} />
                {selectedImage === index && (
                  <div className="thumbnail-indicator"></div>
                )}
              </div>
            ))}
          </div>

          <button className="view-360-btn">
            <i className="fa-solid fa-rotate"></i> 360° View
          </button>
        </div>

        <div className="Checkout-items">
          <div className="product-header">
            <h1 className="product-title">Little Bird by Jools Oliver Multi</h1>
            <div className="product-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fa-solid fa-star filled"></i>
                ))}
                <span className="rating-text">5.0 (124 reviews)</span>
              </div>
              <span className="product-id">
                SKU: #{id?.toString().padStart(6, "0") || "000001"}
              </span>
            </div>
          </div>

          <div className="Items-names">
            <div className="pricing-section">
              <div className="price-display">
                <span className="current-price">
                  €{priceDetails.discounted.toFixed(2)}
                  <span className="original-price">
                    €{priceDetails.original.toFixed(2)}
                  </span>
                </span>
                <div className="price-breakdown">
                  <span className="savings">
                    Save €{priceDetails.savings.toFixed(2)} ({discount}%)
                  </span>
                  <span className="tax">Incl. VAT</span>
                </div>
              </div>

              <div className="payment-options">
                <div className="installment-option">
                  <i className="fa-solid fa-credit-card"></i>
                  <span>
                    4 interest-free payments of €
                    {(priceDetails.discounted / 4).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="stock-info">
              <div className="stock-meter">
                <div
                  className="stock-level"
                  style={{ width: `${(stock / 20) * 100}%` }}
                ></div>
              </div>
              <span className="stock-text">
                {stock > 10
                  ? "In Stock"
                  : stock > 0
                  ? `Only ${stock} left`
                  : "Out of Stock"}
              </span>
            </div>
          </div>

          <div className="Colours">
            <div className="color-header">
              <p>
                Colour:{" "}
                <span>{productColors.find((c) => c.id === color)?.name}</span>
              </p>
              <button
                className="color-view-all"
                onClick={() => navigate("/color-options")}
              >
                View All <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
            <div className="C-pastel">
              {productColors.map((colorOption) => (
                <button
                  key={colorOption.id}
                  className={`color-swatch ${
                    color === colorOption.id ? "selected" : ""
                  }`}
                  onClick={() => setColor(colorOption.id)}
                  aria-label={`Select ${colorOption.name} color`}
                >
                  <span
                    className="swatch-primary"
                    style={{ backgroundColor: colorOption.primary }}
                  ></span>
                  <span
                    className="swatch-secondary"
                    style={{ backgroundColor: colorOption.secondary }}
                  ></span>
                  <span className="color-name">{colorOption.name}</span>
                </button>
              ))}
            </div>

            <div className="Input-size">
              <div className="Input-text">
                <span>Size:</span>
                <button
                  className="size-guide-btn"
                  onClick={() => setShowSizeGuide(true)}
                >
                  <i className="fa-solid fa-ruler"></i> Size Guide
                </button>
              </div>

              <div className="size-selector">
                {productSizes.map((sizeOption) => (
                  <button
                    key={sizeOption.size}
                    className={`size-option ${
                      size === sizeOption.size ? "selected" : ""
                    } ${!sizeOption.available ? "unavailable" : ""} ${
                      sizeOption.lowStock ? "low-stock" : ""
                    }`}
                    onClick={() =>
                      sizeOption.available && setSize(sizeOption.size)
                    }
                    disabled={!sizeOption.available}
                    aria-label={`Select size ${sizeOption.size}`}
                  >
                    {sizeOption.size}
                    {!sizeOption.available && (
                      <span className="size-unavailable">Out of stock</span>
                    )}
                    {sizeOption.lowStock && (
                      <span className="size-low-stock">Low stock</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="quantity-selector">
                <button
                  className="qty-btn minus"
                  onClick={() => handleQuantityChange(false)}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <i className="fa-solid fa-minus"></i>
                </button>
                <span className="qty-display">{quantity}</span>
                <button
                  className="qty-btn plus"
                  onClick={() => handleQuantityChange(true)}
                  disabled={quantity >= 10}
                  aria-label="Increase quantity"
                >
                  <i className="fa-solid fa-plus"></i>
                </button>
                <span className="qty-label">Quantity</span>
              </div>

              <div className="but-Log">
                <button
                  className={`add-to-cart-btn ${
                    showAddToCartConfirmation ? "added" : ""
                  }`}
                  onClick={handleAddToCart}
                  disabled={stock === 0}
                >
                  {stock === 0 ? (
                    <>
                      <i className="fa-solid fa-ban"></i> Out of Stock
                    </>
                  ) : showAddToCartConfirmation ? (
                    <>
                      <i className="fa-solid fa-check"></i> Added to Cart!
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-shopping-bag"></i> Add to Bag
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
                    } fa-heart`}
                  ></i>
                </button>
              </div>

              <button className="buy-now-btn">
                <i className="fa-solid fa-bolt"></i> Buy Now
              </button>

              <div className="secure-checkout">
                <i className="fa-solid fa-shield-alt"></i>
                <span>
                  Secure checkout • 30-day return policy • Free shipping over
                  €50
                </span>
              </div>
            </div>
          </div>

          <div className="Shopping-Items">
            <div className="product-details-accordion">
              <div
                className={`accordion-item ${isDescriptionOpen ? "open" : ""}`}
                onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
              >
                <div className="accordion-header">
                  <h3>Description</h3>
                  <i
                    className={`fa-solid fa-chevron-${
                      isDescriptionOpen ? "up" : "down"
                    }`}
                  ></i>
                </div>
                {isDescriptionOpen && (
                  <div className="accordion-content">
                    <p>
                      Step out in playful style with the Little Bird by Jools
                      Oliver Corduroy Hi-Top Trainer. These sneakers feature a
                      soft corduroy upper, comfortable borg lining, and a
                      durable rubber sole. Perfect for casual outings and
                      everyday wear.
                    </p>
                    <ul>
                      <li>Premium corduroy material</li>
                      <li>Borg lined for extra comfort</li>
                      <li>Rubber sole for traction</li>
                      <li>Available in multiple colors</li>
                      <li>Easy to clean and maintain</li>
                      <li>Perfect for all-day wear</li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="specifications">
                <h4>Specifications</h4>
                <div className="specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">Material</span>
                    <span className="spec-value">100% Cotton</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Care</span>
                    <span className="spec-value">Machine Washable</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Fit</span>
                    <span className="spec-value">Regular Fit</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Origin</span>
                    <span className="spec-value">Designed in UK</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="you-may">
              <div className="section-header">
                <h5>You May Also Like</h5>
                <button
                  className="view-all-btn"
                  onClick={() => navigate("/similar-products")}
                >
                  View All <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
              <div className="c-gid">
                <React.Suspense
                  fallback={
                    <div className="loading-recommendations">
                      Loading recommendations...
                    </div>
                  }
                ></React.Suspense>
              </div>
            </div>

            <div className="recently-viewed">
              <h5>Recently Viewed</h5>
              <div className="recent-items"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mobile-sticky-cart">
        <div className="sticky-price">
          <span className="sticky-current">
            €{priceDetails.discounted.toFixed(2)}
          </span>
          <span className="sticky-original">
            €{priceDetails.original.toFixed(2)}
          </span>
        </div>
        <button
          className="sticky-add-btn"
          onClick={handleAddToCart}
          disabled={stock === 0}
        >
          {stock === 0 ? "Out of Stock" : "Add to Bag"}
        </button>
      </div>

      {showSizeGuide && (
        <React.Suspense
          fallback={<div className="modal-loading">Loading size guide...</div>}
        >
          <SizeGuideModal onClose={() => setShowSizeGuide(false)} />
        </React.Suspense>
      )}
    </div>
  );
}
