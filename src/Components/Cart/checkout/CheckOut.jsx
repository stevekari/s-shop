import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import "./CheckOut.css";

export default function CheckOut() {
  const { cart, removeFromCart, updateQuantity, getTotal, clearCart } = useContext(CartContext);
  const { user, createOrder } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [step, setStep] = useState("cart"); // "cart" | "payment"
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Payment form state
  const [cardData, setCardData] = useState({
    name: user?.name || "",
    number: "",
    expiry: "",
    cvc: "",
    email: user?.email || "",
    address: user?.address || "",
    city: user?.city || "",
  });

  const subtotal = parseFloat(getTotal()) || 0;
  const freeShippingThreshold = 50;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 4.99;
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "SAVE10" || code === "WELCOME10") {
      setAppliedDiscount(10);
      setCouponMsg("10% discount applied!");
    } else if (code === "SAVE20") {
      setAppliedDiscount(20);
      setCouponMsg("20% discount applied!");
    } else {
      setAppliedDiscount(0);
      setCouponMsg("Invalid coupon code.");
    }
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, "");
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(" ") : cleaned;
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const last4 = cardData.number.replace(/\s/g, "").slice(-4) || "3456";

    // Create official order receipt
    const newOrder = createOrder({
      items: cart,
      subtotal: subtotal,
      shipping: shippingCost,
      discount: discountAmount,
      total: grandTotal,
      cardName: cardData.name || user?.name || "Stephen",
      cardLast4: last4,
      paymentMethod: `Credit Card (Visa ending in ${last4})`,
    });

    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate("/success", { state: { order: newOrder } });
    }, 1800);
  };

  if (!cart.length) {
    return (
      <div className="cart-page-wrap">
        <div className="empty-cart-card">
          <div className="empty-cart-icon">
            <i className="fa-solid fa-bag-shopping"></i>
          </div>
          <h2>{t.cartEmpty}</h2>
          <p>Explore our latest arrivals across departments and find something you love.</p>
          <div className="empty-cart-actions">
            <Link to="/women" className="empty-action-btn primary">
              {t.women}
            </Link>
            <Link to="/men" className="empty-action-btn secondary">
              {t.men}
            </Link>
            <Link to="/brands" className="empty-action-btn secondary">
              {t.brands}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-wrap">
      <div className="cart-main-container">
        {/* Progress Bar & Stepper */}
        <div className="cart-stepper-header">
          <div className="stepper-nav">
            <button
              type="button"
              className={`step-btn ${step === "cart" ? "active" : "completed"}`}
              onClick={() => setStep("cart")}
            >
              <span className="step-num">1</span>
              <span>Shopping Bag ({cart.length})</span>
            </button>
            <i className="fa-solid fa-chevron-right step-arrow"></i>
            <button
              type="button"
              className={`step-btn ${step === "payment" ? "active" : ""}`}
              onClick={() => setStep("payment")}
            >
              <span className="step-num">2</span>
              <span>Payment & Receipt</span>
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="shipping-progress-banner">
            {remainingForFreeShipping > 0 ? (
              <p>
                <i className="fa-solid fa-truck-fast"></i> Add <strong>€{remainingForFreeShipping.toFixed(2)}</strong> more to get <strong>FREE Express Delivery</strong>!
              </p>
            ) : (
              <p className="free-achieved">
                <i className="fa-solid fa-circle-check"></i> Congratulations! You've unlocked <strong>FREE Delivery</strong>!
              </p>
            )}
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* 2-Column Cart Layout */}
        <div className="cart-layout-grid">
          {/* LEFT: Items List or Payment Form */}
          <div className="cart-left-col">
            {step === "cart" ? (
              <div className="cart-items-card">
                <div className="cart-items-header">
                  <h3>Items in Your Bag</h3>
                  <button type="button" className="clear-bag-btn" onClick={clearCart}>
                    <i className="fa-solid fa-trash-can"></i> Clear All
                  </button>
                </div>

                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.id} className="compact-cart-item">
                      <div className="item-thumb-box">
                        <img src={item.imgPth} alt={item.itemName} />
                      </div>

                      <div className="item-info-col">
                        <div className="item-title-row">
                          <h4>{item.itemName}</h4>
                          <button
                            type="button"
                            className="item-delete-btn"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Remove product"
                          >
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </div>

                        <span className="item-category-label">{item.category || "Fashion Item"}</span>

                        <div className="item-bottom-controls">
                          <div className="compact-stepper">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, Math.max(1, (item.qty || 1) - 1))}
                              disabled={(item.qty || 1) <= 1}
                            >
                              <i className="fa-solid fa-minus"></i>
                            </button>
                            <span className="stepper-count">{item.qty || 1}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, (item.qty || 1) + 1)}
                            >
                              <i className="fa-solid fa-plus"></i>
                            </button>
                          </div>

                          <div className="item-price-col">
                            <span className="unit-price">€{parseFloat(item.newPrice).toFixed(2)} each</span>
                            <strong className="item-line-total">
                              €{(parseFloat(item.newPrice) * (item.qty || 1)).toFixed(2)}
                            </strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-items-footer">
                  <Link to="/" className="keep-shopping-link">
                    <i className="fa-solid fa-arrow-left"></i> Continue Shopping
                  </Link>
                </div>
              </div>
            ) : (
              /* Payment Step */
              <div className="checkout-payment-card">
                <div className="payment-card-head">
                  <h3>Secure Payment & Delivery</h3>
                  <button type="button" className="back-to-cart-btn" onClick={() => setStep("cart")}>
                    <i className="fa-solid fa-arrow-left"></i> Edit Bag
                  </button>
                </div>

                <form onSubmit={handlePaymentSubmit} className="checkout-compact-form">
                  <div className="form-section-title">
                    <i className="fa-solid fa-credit-card"></i> Card Information
                  </div>

                  <div className="c-form-group">
                    <label>Name on Card</label>
                    <input
                      type="text"
                      placeholder="Stephen Karikari"
                      value={cardData.name}
                      onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="c-form-group">
                    <label>Card Number</label>
                    <div className="input-with-card-brand">
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 3456"
                        maxLength="19"
                        value={cardData.number}
                        onChange={(e) =>
                          setCardData({
                            ...cardData,
                            number: formatCardNumber(e.target.value),
                          })
                        }
                        required
                      />
                      <i className="fa-brands fa-cc-visa card-icon-badge"></i>
                    </div>
                  </div>

                  <div className="c-form-row">
                    <div className="c-form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength="5"
                        value={cardData.expiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, "");
                          if (val.length >= 2) val = val.slice(0, 2) + "/" + val.slice(2, 4);
                          setCardData({ ...cardData, expiry: val });
                        }}
                        required
                      />
                    </div>

                    <div className="c-form-group">
                      <label>CVC / Security Code</label>
                      <input
                        type="password"
                        placeholder="•••"
                        maxLength="4"
                        value={cardData.cvc}
                        onChange={(e) => setCardData({ ...cardData, cvc: e.target.value.replace(/\D/g, "") })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-section-title" style={{ marginTop: "18px" }}>
                    <i className="fa-solid fa-truck"></i> Shipping Address
                  </div>

                  <div className="c-form-group">
                    <label>Delivery Address</label>
                    <input
                      type="text"
                      placeholder="14 Kingsway Boulevard, Suite 4B"
                      value={cardData.address}
                      onChange={(e) => setCardData({ ...cardData, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="c-form-row">
                    <div className="c-form-group">
                      <label>City</label>
                      <input
                        type="text"
                        placeholder="London"
                        value={cardData.city}
                        onChange={(e) => setCardData({ ...cardData, city: e.target.value })}
                        required
                      />
                    </div>

                    <div className="c-form-group">
                      <label>Email Receipt To</label>
                      <input
                        type="email"
                        placeholder="stephen@example.com"
                        value={cardData.email}
                        onChange={(e) => setCardData({ ...cardData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="pay-now-action-btn" disabled={isProcessing}>
                    {isProcessing ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin"></i> Authorizing Payment...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-lock"></i> Pay €{grandTotal.toFixed(2)} & Generate Receipt
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* RIGHT: Order Summary Card */}
          <div className="cart-right-col">
            <div className="order-summary-card">
              <h3>Order Summary</h3>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="coupon-box">
                <input
                  type="text"
                  placeholder="Promo code (SAVE10 / SAVE20)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button type="submit">Apply</button>
              </form>
              {couponMsg && (
                <span className={`coupon-feedback ${appliedDiscount > 0 ? "success" : "error"}`}>
                  {couponMsg}
                </span>
              )}

              <div className="summary-breakdown">
                <div className="summary-row">
                  <span>Bag Subtotal ({cart.length} items)</span>
                  <strong>€{subtotal.toFixed(2)}</strong>
                </div>

                <div className="summary-row">
                  <span>Estimated Shipping</span>
                  <strong className={shippingCost === 0 ? "free-shipping-text" : ""}>
                    {shippingCost === 0 ? "FREE" : `€${shippingCost.toFixed(2)}`}
                  </strong>
                </div>

                {appliedDiscount > 0 && (
                  <div className="summary-row discount-row">
                    <span>Coupon Discount ({appliedDiscount}%)</span>
                    <strong>-€{discountAmount.toFixed(2)}</strong>
                  </div>
                )}

                <div className="summary-row vat-note">
                  <span>Included VAT (20%)</span>
                  <span>€{((grandTotal * 0.2) / 1.2).toFixed(2)}</span>
                </div>

                <div className="summary-total-divider"></div>

                <div className="summary-grand-total">
                  <span>Total Due</span>
                  <strong className="total-price-text">€{grandTotal.toFixed(2)}</strong>
                </div>
              </div>

              {step === "cart" ? (
                <button
                  type="button"
                  className="proceed-checkout-btn"
                  onClick={() => setStep("payment")}
                >
                  Proceed to Checkout <i className="fa-solid fa-arrow-right"></i>
                </button>
              ) : (
                <button
                  type="button"
                  className="proceed-checkout-btn"
                  onClick={handlePaymentSubmit}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : `Complete Purchase • €${grandTotal.toFixed(2)}`}
                </button>
              )}

              {/* Trust Features */}
              <div className="cart-trust-badges">
                <div className="trust-badge-row">
                  <i className="fa-solid fa-shield-halved"></i>
                  <span>256-Bit SSL Encrypted Checkout</span>
                </div>
                <div className="trust-badge-row">
                  <i className="fa-solid fa-rotate-left"></i>
                  <span>30-Day Easy Returns & Exchanges</span>
                </div>
                <div className="trust-badge-row">
                  <i className="fa-solid fa-file-invoice"></i>
                  <span>Instant Official Tax Invoice & Receipt</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}