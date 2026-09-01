import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "./Success.css";

export function Success() {
  const location = useLocation();
  const { orders } = useAuth();

  const order = location.state?.order || (orders && orders[0]) || {
    orderId: "REC-" + Math.floor(100000 + Math.random() * 900000),
    total: 89.00,
    trackingNumber: "TRK-GB-9928172",
  };

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon-wrap">
          <i className="fa-solid fa-circle-check"></i>
        </div>

        <span className="success-badge">PAYMENT CONFIRMED</span>
        <h1>Order Successful!</h1>
        <p className="success-subtitle">
          Thank you for your purchase. Your payment was processed successfully and your official receipt has been issued.
        </p>

        {/* Order Details Pill */}
        <div className="order-summary-pill">
          <div className="summary-col">
            <span className="col-label">Receipt Number</span>
            <strong className="col-val">#{order.orderId}</strong>
          </div>
          <div className="summary-col">
            <span className="col-label">Total Paid</span>
            <strong className="col-val price">€{Number(order.total).toFixed(2)}</strong>
          </div>
          <div className="summary-col">
            <span className="col-label">Estimated Delivery</span>
            <strong className="col-val">3 - 5 Business Days</strong>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="success-actions-grid">
          <Link to={`/receipt/${order.orderId}`} className="success-btn receipt">
            <i className="fa-solid fa-file-invoice"></i> View & Print Receipt Copy
          </Link>
          <Link to="/account" className="success-btn account">
            <i className="fa-solid fa-user-check"></i> View in Client Account
          </Link>
          <Link to="/" className="success-btn shop">
            <i className="fa-solid fa-store"></i> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}