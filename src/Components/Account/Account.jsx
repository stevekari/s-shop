import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import "./Account.css";

export default function Account() {
  const { user, isAuthenticated, logout, getUserOrders } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("orders");
  const navigate = useNavigate();

  const orders = getUserOrders(user?.email);

  if (!isAuthenticated && !user) {
    return (
      <div className="account-login-prompt">
        <div className="prompt-card">
          <div className="prompt-icon">
            <i className="fa-solid fa-lock"></i>
          </div>
          <h2>{t.clientDashboard}</h2>
          <p>Please log in or create an account to view your order copies and receipts.</p>
          <div className="prompt-actions">
            <Link to="/login" className="prompt-btn primary">
              <i className="fa-solid fa-right-to-bracket"></i> {t.login}
            </Link>
            <Link to="/" className="prompt-btn secondary">
              <i className="fa-solid fa-arrow-left"></i> {t.home}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="account-page">
      <div className="account-container">
        {/* Profile Header Card */}
        <div className="account-profile-header">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">
              <i className="fa-solid fa-user-check"></i>
            </div>
            <div className="profile-details">
              <h2>{user?.name || "Stephen Karikari"}</h2>
              <p className="profile-email">
                <i className="fa-regular fa-envelope"></i> {user?.email || "stephen@example.com"}
              </p>
              <span className="profile-badge">{t.verifiedClient}</span>
            </div>
          </div>

          <div className="profile-header-actions">
            <Link to="/checkout" className="header-cart-link">
              <i className="fa-solid fa-bag-shopping"></i> {t.cart}
            </Link>
            <button type="button" className="logout-btn" onClick={handleLogout}>
              <i className="fa-solid fa-arrow-right-from-bracket"></i> {t.signOut}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="account-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            <i className="fa-solid fa-receipt"></i> {t.ordersAndReceipts} ({orders.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <i className="fa-solid fa-address-card"></i> {t.deliveryInfo}
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "security" ? "active" : ""}`}
            onClick={() => setActiveTab("security")}
          >
            <i className="fa-solid fa-shield-halved"></i> {t.securityPrivacy}
          </button>
        </div>

        {/* Tab Content: Orders & Receipts */}
        {activeTab === "orders" && (
          <div className="account-orders-section">
            <div className="section-head">
              <h3>Purchased Orders & Payment Receipts</h3>
              <p>View, print, or download official tax receipt copies of all your transactions.</p>
            </div>

            {orders.length === 0 ? (
              <div className="no-orders-box">
                <i className="fa-solid fa-bag-shopping empty-bag-icon"></i>
                <h4>No receipts found</h4>
                <p>You haven't completed any purchases yet.</p>
                <Link to="/" className="start-shopping-btn">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.orderId} className="order-receipt-card">
                    <div className="order-receipt-header">
                      <div className="order-id-date">
                        <span className="receipt-tag">OFFICIAL RECEIPT</span>
                        <h4>Order #{order.orderId}</h4>
                        <span className="order-date">
                          {new Date(order.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>

                      <div className="order-status-price">
                        <span className="status-badge paid">
                          <i className="fa-solid fa-circle-check"></i> {order.status || "Paid"}
                        </span>
                        <div className="receipt-total-amount">
                          <span>Total Paid:</span>
                          <strong>€{Number(order.total).toFixed(2)}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="order-items-preview">
                      {order.items && order.items.length > 0 ? (
                        order.items.map((item, idx) => (
                          <div key={idx} className="order-item-row">
                            <img
                              src={item.imgPth || "https://via.placeholder.com/80"}
                              alt={item.itemName}
                              className="item-thumb"
                            />
                            <div className="item-info">
                              <h5>{item.itemName}</h5>
                              <span>Qty: {item.qty || 1} • €{item.newPrice} each</span>
                            </div>
                            <div className="item-total-price">
                              €{(parseFloat(String(item.newPrice).replace(/[^0-9.]/g, "")) * (item.qty || 1)).toFixed(2)}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="no-items-note">Order details confirmed</p>
                      )}
                    </div>

                    {/* Order Footer with Quick Actions */}
                    <div className="order-receipt-footer">
                      <div className="payment-note">
                        <i className="fa-solid fa-credit-card"></i>
                        <span>Paid via {order.paymentMethod || "Credit Card (Visa)"}</span>
                      </div>

                      <div className="receipt-actions">
                        <Link to={`/receipt/${order.orderId}`} className="view-receipt-btn">
                          <i className="fa-solid fa-file-invoice"></i> View Official Receipt Copy
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content: Profile & Delivery Info */}
        {activeTab === "profile" && (
          <div className="account-details-section">
            <h3>Delivery & Client Information</h3>
            <div className="details-grid">
              <div className="detail-item">
                <label>Full Name</label>
                <div className="detail-value">{user?.name || "Stephen Karikari"}</div>
              </div>
              <div className="detail-item">
                <label>Email Address</label>
                <div className="detail-value">{user?.email || "stephen@example.com"}</div>
              </div>
              <div className="detail-item">
                <label>Primary Phone</label>
                <div className="detail-value">{user?.phone || "+44 7911 123456"}</div>
              </div>
              <div className="detail-item">
                <label>Shipping Address</label>
                <div className="detail-value">{user?.address || "14 Kingsway Boulevard, Suite 4B"}</div>
              </div>
              <div className="detail-item">
                <label>City & Country</label>
                <div className="detail-value">{user?.city || "London, United Kingdom"}</div>
              </div>
              <div className="detail-item">
                <label>Account Status</label>
                <div className="detail-value status-active">Active Customer</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Payment & Security */}
        {activeTab === "security" && (
          <div className="account-details-section">
            <h3>Security & Payment Protection</h3>
            <div className="security-cards-grid">
              <div className="sec-card">
                <i className="fa-solid fa-lock"></i>
                <h4>256-Bit SSL Encryption</h4>
                <p>All transactions, receipts and payment details are encrypted with bank-level security.</p>
              </div>
              <div className="sec-card">
                <i className="fa-solid fa-file-shield"></i>
                <h4>Official Tax Receipts</h4>
                <p>All purchases generate legally compliant electronic receipts and purchase confirmations.</p>
              </div>
              <div className="sec-card">
                <i className="fa-solid fa-credit-card"></i>
                <h4>Saved Payment Methods</h4>
                <p>Visa ending in 3456 (Secured via tokenized PCI-DSS gateway).</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

