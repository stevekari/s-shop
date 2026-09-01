import React, { useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Receipt.css";

export default function Receipt() {
  const { orderId } = useParams();
  const { getOrderById, user } = useAuth();
  const navigate = useNavigate();
  const receiptRef = useRef(null);

  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="receipt-not-found">
        <div className="not-found-box">
          <i className="fa-solid fa-file-circle-xmark not-found-icon"></i>
          <h2>Receipt Not Found</h2>
          <p>We couldn't find an order receipt matching #{orderId}.</p>
          <div className="not-found-actions">
            <Link to="/account" className="back-btn primary">
              <i className="fa-solid fa-arrow-left"></i> View My Orders
            </Link>
            <Link to="/" className="back-btn secondary">
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(order.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="receipt-page-wrapper">
      <div className="receipt-toolbar no-print">
        <button type="button" className="toolbar-btn back" onClick={() => navigate("/account")}>
          <i className="fa-solid fa-arrow-left"></i> Back to Account
        </button>

        <div className="toolbar-actions">
          <button type="button" className="toolbar-btn print" onClick={handlePrint}>
            <i className="fa-solid fa-print"></i> Print Receipt Copy
          </button>
          <Link to="/" className="toolbar-btn shop">
            <i className="fa-solid fa-store"></i> Continue Shopping
          </Link>
        </div>
      </div>

      {/* Official Tax Invoice Document */}
      <div className="receipt-document" ref={receiptRef}>
        {/* Document Header */}
        <div className="doc-header">
          <div className="doc-brand">
            <h1 className="brand-logo">Stephen Shop</h1>
            <p className="brand-tagline">Premium Fashion & Lifestyle Store</p>
            <p className="brand-vat">VAT Reg No: GB 982 4410 22 • support@stephenshop.com</p>
          </div>

          <div className="doc-receipt-meta">
            <div className="paid-stamp">
              <i className="fa-solid fa-circle-check"></i> PAID IN FULL
            </div>
            <h2>OFFICIAL RECEIPT</h2>
            <div className="meta-row">
              <strong>Receipt Number:</strong>
              <span>#{order.orderId}</span>
            </div>
            <div className="meta-row">
              <strong>Date of Issue:</strong>
              <span>{formattedDate}</span>
            </div>
            <div className="meta-row">
              <strong>Tracking Reference:</strong>
              <span>{order.trackingNumber || "TRK-2026-98102"}</span>
            </div>
          </div>
        </div>

        <div className="doc-divider"></div>

        {/* Customer & Shipping Grid */}
        <div className="doc-parties-grid">
          <div className="party-box">
            <h4>Billed & Shipped To:</h4>
            <div className="party-content">
              <strong>{order.customer?.name || user?.name || "Valued Client"}</strong>
              <p>{order.customer?.address || user?.address || "14 Kingsway Boulevard"}</p>
              <p>{order.customer?.city || user?.city || "London"}, {order.customer?.country || "United Kingdom"}</p>
              <p><i className="fa-regular fa-envelope"></i> {order.customer?.email || user?.email || "stephen@example.com"}</p>
              <p><i className="fa-solid fa-phone"></i> {order.customer?.phone || user?.phone || "+44 7911 123456"}</p>
            </div>
          </div>

          <div className="party-box payment-summary-box">
            <h4>Payment Confirmation:</h4>
            <div className="party-content">
              <div className="pay-line">
                <span>Payment Method:</span>
                <strong>{order.paymentMethod || "Credit Card (Visa)"}</strong>
              </div>
              <div className="pay-line">
                <span>Payment Status:</span>
                <span className="badge-confirmed">Authorized & Captured</span>
              </div>
              <div className="pay-line">
                <span>Currency:</span>
                <strong>EUR (€)</strong>
              </div>
              <div className="pay-line">
                <span>Dispatched Via:</span>
                <strong>Express Tracked Courier</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="doc-table-wrapper">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Item Description</th>
                <th className="text-center">Qty</th>
                <th className="text-right">Unit Price</th>
                <th className="text-right">Line Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items && order.items.length > 0 ? (
                order.items.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <div className="table-item-cell">
                        <img
                          src={item.imgPth || "https://via.placeholder.com/60"}
                          alt={item.itemName}
                          className="table-item-img"
                        />
                        <div>
                          <strong>{item.itemName}</strong>
                          <span className="item-sku">SKU: SSHOP-{item.id || index + 100}</span>
                        </div>
                      </div>
                    </td>
                    <td className="text-center">{item.qty || 1}</td>
                    <td className="text-right">€{Number(item.newPrice).toFixed(2)}</td>
                    <td className="text-right">
                      €{(parseFloat(String(item.newPrice).replace(/[^0-9.]/g, "")) * (item.qty || 1)).toFixed(2)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">Order item details confirmed.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Financial Calculation Summary */}
        <div className="doc-summary-wrapper">
          <div className="doc-notes">
            <h5>Customer Notice & Return Policy:</h5>
            <p>
              Thank you for choosing Stephen Shop. Keep this official receipt for your warranty and tax records.
              All items are covered under our 30-day money back guarantee and 1-year product warranty.
            </p>
          </div>

          <div className="doc-totals-box">
            <div className="total-line">
              <span>Subtotal:</span>
              <span>€{(Number(order.subtotal) || Number(order.total)).toFixed(2)}</span>
            </div>

            {order.shipping !== undefined && (
              <div className="total-line">
                <span>Shipping & Handling:</span>
                <span>{order.shipping === 0 ? "FREE" : `€${Number(order.shipping).toFixed(2)}`}</span>
              </div>
            )}

            {order.discount > 0 && (
              <div className="total-line discount-line">
                <span>Discount / Promo:</span>
                <span>-€{Number(order.discount).toFixed(2)}</span>
              </div>
            )}

            <div className="total-line vat-line">
              <span>Includes 20% VAT:</span>
              <span>€{((Number(order.total) * 0.2) / 1.2).toFixed(2)}</span>
            </div>

            <div className="grand-total-line">
              <span>Grand Total Paid:</span>
              <strong>€{Number(order.total).toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Document Footer */}
        <div className="doc-footer">
          <p>Stephen Shop Inc. • Official E-Commerce Transaction Receipt • Generated Automatically</p>
          <p>For inquiries, contact support@stephenshop.com or call +44 (0) 20 7946 0192</p>
        </div>
      </div>
    </div>
  );
}

