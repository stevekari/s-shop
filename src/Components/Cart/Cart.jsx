import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import { CartIcon, EmptyCartIllustration, CartSkeleton } from "./IconItems";
import { CartContext } from "../../../context/CartContext";


export default function Cart() {
  const [animateAdd, setAnimateAdd] = useState(false);
  const [removingIndex, setRemovingIndex] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [shippingCost, setShippingCost] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [showClearCartModal, setShowClearCartModal] = useState(false);
  const [cartAnimation, setCartAnimation] = useState("");

  const { cart, setCart, addToCart, removeFromCart, clearCart: contextClearCart } = useContext(CartContext);

  const navigate = useNavigate();
  const cartRef = useRef(null);
  const addAnimationTimeout = useRef(null);

  const coupons = {
    WELCOME10: 10,
    SAVE20: 20,
    FREESHIP: 0,
    SUMMER25: 25,
  };

  // Simulate recommended products
  useEffect(() => {
    const recommendations = [
      { id: 999, name: "Recommended Product 1", price: 29.99, image: "https://via.placeholder.com/150" },
      { id: 998, name: "Recommended Product 2", price: 39.99, image: "https://via.placeholder.com/150" },
    ];
    setRecommendedProducts(recommendations);
  }, []);

  // Calculate shipping based on total
  useEffect(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.qty * Number(item.newPrice),
      0
    );
    setShippingCost(subtotal > 50 ? 0 : 5.99);
  }, [cart]);

  // Animation when items are added
  useEffect(() => {
    if (cart.length > 0) {
      setAnimateAdd(true);
      addAnimationTimeout.current = setTimeout(() => setAnimateAdd(false), 500);
    }
    return () => {
      if (addAnimationTimeout.current) {
        clearTimeout(addAnimationTimeout.current);
      }
    };
  }, [cart]);

  const increaseQty = (index) => {
    setCartAnimation("increase");
    const updated = [...cart];
    updated[index].qty += 1;
    setCart(updated);

    // Show notification
    showNotification(
      `Increased quantity of ${updated[index].itemName}`,
      "success"
    );
  };

  const decreaseQty = (index) => {
    setCartAnimation("decrease");
    const updated = [...cart];
    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
      setCart(updated);
      showNotification(
        `Decreased quantity of ${updated[index].itemName}`,
        "info"
      );
    }
  };

  const removeItem = (index) => {
    setRemovingIndex(index);
    setTimeout(() => {
      const itemName = cart[index].itemName;
      const updated = cart.filter((_, i) => i !== index);
      setCart(updated);
      setRemovingIndex(null);
      showNotification(`Removed ${itemName} from cart`, "info");
    }, 300);
  };

  const applyCoupon = () => {
    const coupon = couponCode.trim().toUpperCase();
    if (coupons[coupon]) {
      setAppliedCoupon({ code: coupon, discount: coupons[coupon] });
      showNotification(`Coupon "${coupon}" applied successfully!`, "success");
    } else {
      showNotification("Invalid coupon code", "error");
    }
  };

  const clearCartHandler = () => {
    setShowClearCartModal(true);
  };

  const confirmClearCart = () => {
    contextClearCart();
    setShowClearCartModal(false);
    showNotification("Cart cleared successfully", "info");
  };

  const proceedToCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      navigate("/checkout");
      setIsCheckingOut(false);
    }, 1000);
  };

  const showNotification = (message, type = "info") => {
    const notification = document.createElement("div");
    notification.className = `cart-notification ${type}`;
    notification.innerHTML = `
      <i class="fa-solid fa-${type === "success" ? "check" : type === "error" ? "exclamation" : "info"
      }"></i>
      <span>${message}</span>
    `;

    document.querySelector(".cart-page")?.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 10);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  const calculateSubtotal = () => {
    return cart.reduce(
      (sum, item) => sum + item.qty * Number(item.newPrice),
      0
    );
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    const subtotal = calculateSubtotal();
    return appliedCoupon.code === "FREESHIP"
      ? 0
      : (subtotal * appliedCoupon.discount) / 100;
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    const shipping = appliedCoupon?.code === "FREESHIP" ? 0 : shippingCost;
    return subtotal - discount + shipping;
  };

  const addRecommendedProduct = (product) => {
    addToCart(product);
    showNotification(`Added ${product.name} to cart`, "success");
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart-page">
        <EmptyCartIllustration />
        <div className="empty-cart-actions">
          <button
            className="continue-shopping-btn"
            onClick={() => navigate("/")}
          >
            <i className="fa-solid fa-arrow-left"></i> Continue Shopping
          </button>
          <div className="recommended-products">
            <h3>You might also like</h3>
            <div className="recommended-grid">
              {recommendedProducts.map((product) => (
                <div key={product.id} className="recommended-item">
                  <img src={product.image} alt={product.name} />
                  <div className="recommended-info">
                    <h4>{product.name}</h4>
                    <p className="price">€{product.price.toFixed(2)}</p>
                    <button
                      className="add-recommended-btn"
                      onClick={() => addRecommendedProduct(product)}
                    >
                      <i className="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`cart-page ${animateAdd ? "adding-item" : ""}`}
      ref={cartRef}
    >
      {/* Header */}
      <div className="cart-header">
        <div className="cart-title-section">
          <h1 className="cart-title">
            <CartIcon />
            Your Shopping Cart
            <span className="cart-count-badge">{cart.length} items</span>
          </h1>
          <p className="cart-subtitle">
            Review your items and proceed to checkout
          </p>
        </div>
        <button className="clear-cart-btn" onClick={clearCartHandler}>
          <i className="fa-solid fa-trash"></i> Clear Cart
        </button>
      </div>

      {/* Cart Content */}
      <div className="cart-content-wrapper">
        <div className="cart-items-section">
          {/* Cart Items List */}
          <div className="cart-items-list">
            {cart.map((item, index) => (
              <div
                className={`cart-item ${removingIndex === index ? "removing" : ""
                  } ${cartAnimation}`}
                key={`${item.id}-${index}`}
                data-item-index={index}
              >
                {/* Product Image */}
                <div className="cart-item-image-container">
                  <img
                    src={item.imgPth}
                    alt={item.itemName}
                    className="cart-img"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/150?text=Product";
                    }}
                  />
                  <div className="item-badges">
                    {item.qty > 1 && (
                      <span className="quantity-badge">{item.qty}x</span>
                    )}
                    {item.discount && (
                      <span className="discount-badge">-{item.discount}%</span>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="cart-info">
                  <div className="cart-info-header">
                    <h3 className="cart-name">{item.itemName}</h3>
                    <button
                      className="remove-item-btn"
                      onClick={() => removeItem(index)}
                      aria-label={`Remove ${item.itemName}`}
                    >
                      <i className="fa-solid fa-times"></i>
                    </button>
                  </div>

                  <div className="cart-price-section">
                    <p className="cart-price">
                      €{Number(item.newPrice).toFixed(2)}
                    </p>
                    {item.originalPrice && (
                      <p className="cart-original-price">
                        €{Number(item.originalPrice).toFixed(2)}
                      </p>
                    )}
                  </div>

                  {/* Quantity Controls */}
                  <div className="qty-controls">
                    <button
                      className="qty-btn minus"
                      onClick={() => decreaseQty(index)}
                      aria-label="Decrease quantity"
                      disabled={item.qty <= 1}
                    >
                      <i className="fa-solid fa-minus"></i>
                    </button>
                    <span className="qty-display">{item.qty}</span>
                    <button
                      className="qty-btn plus"
                      onClick={() => increaseQty(index)}
                      aria-label="Increase quantity"
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                    <span className="item-total">
                      €{(item.qty * Number(item.newPrice)).toFixed(2)}
                    </span>
                  </div>

                  {/* Save for Later */}
                  <button className="save-for-later-btn">
                    <i className="fa-solid fa-bookmark"></i> Save for later
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Section */}
          <div className="coupon-section">
            <div className="coupon-input-group">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="coupon-input"
              />
              <button
                className="apply-coupon-btn"
                onClick={applyCoupon}
                disabled={!couponCode.trim()}
              >
                Apply Coupon
              </button>
            </div>
            {appliedCoupon && (
              <div className="applied-coupon">
                <span className="coupon-code">{appliedCoupon.code}</span>
                <span className="coupon-discount">
                  -
                  {appliedCoupon.code === "FREESHIP"
                    ? "Free Shipping"
                    : `${appliedCoupon.discount}% off`}
                </span>
                <button
                  className="remove-coupon-btn"
                  onClick={() => setAppliedCoupon(null)}
                >
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>
            )}
            <div className="available-coupons">
              <p>Available coupons:</p>
              <div className="coupon-tags">
                {Object.entries(coupons).map(([code, discount]) => (
                  <span
                    key={code}
                    className="coupon-tag"
                    onClick={() => {
                      setCouponCode(code);
                      showNotification(`Coupon ${code} copied`, "info");
                    }}
                  >
                    {code}:{" "}
                    {code === "FREESHIP" ? "Free Shipping" : `${discount}% off`}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended Products */}
          {recommendedProducts.length > 0 && (
            <div className="cart-recommendations">
              <h3>Frequently bought together</h3>
              <div className="recommended-grid">
                {recommendedProducts.map((product) => (
                  <div key={product.id} className="recommended-item">
                    <img src={product.image} alt={product.name} />
                    <div className="recommended-info">
                      <h4>{product.name}</h4>
                      <p className="price">€{product.price.toFixed(2)}</p>
                      <button
                        className="add-recommended-btn"
                        onClick={() => addToCart(product)}
                      >
                        <i className="fa-solid fa-cart-plus"></i> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <div className="summary-card">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal ({cart.length} items)</span>
                <span>€{calculateSubtotal().toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span className={shippingCost === 0 ? "free" : ""}>
                  {shippingCost === 0 ? "FREE" : `€${shippingCost.toFixed(2)}`}
                </span>
              </div>

              {appliedCoupon && (
                <div className="summary-row discount">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span className="discount-amount">
                    -€{calculateDiscount().toFixed(2)}
                  </span>
                </div>
              )}

              <div className="summary-divider"></div>

              <div className="summary-row total">
                <span>Total</span>
                <span className="total-amount">
                  €{calculateTotal().toFixed(2)}
                </span>
              </div>

              <div className="summary-note">
                <i className="fa-solid fa-info-circle"></i>
                <small>
                  Prices include VAT. Shipping calculated at checkout.
                </small>
              </div>
            </div>

            <button
              className="checkout-btn"
              onClick={proceedToCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin"></i> Processing...
                </>
              ) : (
                <>
                  Proceed to Checkout
                  <i className="fa-solid fa-arrow-right"></i>
                </>
              )}
            </button>

            <div className="payment-methods">
              <p>Secure payment with:</p>
              <div className="payment-icons">
                <i className="fa-brands fa-cc-visa"></i>
                <i className="fa-brands fa-cc-mastercard"></i>
                <i className="fa-brands fa-cc-amex"></i>
                <i className="fa-brands fa-cc-paypal"></i>
                <i className="fa-brands fa-apple-pay"></i>
              </div>
            </div>

            <div className="security-info">
              <i className="fa-solid fa-shield-alt"></i>
              <span>Your payment is secure and encrypted</span>
            </div>

            <button
              className="continue-shopping-btn secondary"
              onClick={() => navigate("/")}
            >
              <i className="fa-solid fa-arrow-left"></i> Continue Shopping
            </button>
          </div>
        </div>
      </div>

      {/* Clear Cart Modal */}
      {showClearCartModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Clear Cart</h3>
              <button
                className="modal-close"
                onClick={() => setShowClearCartModal(false)}
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <i className="fa-solid fa-exclamation-triangle warning-icon"></i>
              <p>Are you sure you want to remove all items from your cart?</p>
              <p className="modal-note">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button
                className="modal-btn cancel"
                onClick={() => setShowClearCartModal(false)}
              >
                Cancel
              </button>
              <button className="modal-btn confirm" onClick={confirmClearCart}>
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}