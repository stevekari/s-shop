import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login, signup, user } = useAuth();
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    city: "",
    phone: "",
  });

  // If already logged in, redirect to account
  if (user) {
    navigate("/account");
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      if (isSignUp) {
        await signup(formData);
        setSuccessMsg("Account created successfully! Redirecting...");
      } else {
        await login(formData.email, formData.password);
        setSuccessMsg("Logged in successfully! Redirecting...");
      }

      setTimeout(() => {
        navigate("/account");
      }, 700);
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Quick Demo Account Helper
  const handleQuickDemo = async () => {
    setLoading(true);
    setError("");
    try {
      await login("stephen@example.com", "password123");
      navigate("/account");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Header Icon */}
        <div className="auth-brand">
          <div className="auth-logo-icon">
            <i className="fa-solid fa-bag-shopping"></i>
          </div>
          <h2>Stephen Shop</h2>
          <p>Client Portal & Purchase Receipts</p>
        </div>

        {/* Tab Switcher */}
        <div className="auth-mode-tabs">
          <button
            type="button"
            className={`auth-tab-btn ${!isSignUp ? "active" : ""}`}
            onClick={() => {
              setIsSignUp(false);
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab-btn ${isSignUp ? "active" : ""}`}
            onClick={() => {
              setIsSignUp(true);
              setError("");
            }}
          >
            Create Account
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <div className="auth-alert error">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="auth-alert success">
            <i className="fa-solid fa-circle-check"></i>
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {isSignUp && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-icon-wrap">
                <i className="fa-regular fa-user input-icon"></i>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Stephen Karikari"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-icon-wrap">
              <i className="fa-regular fa-envelope input-icon"></i>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="client@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-icon-wrap">
              <i className="fa-solid fa-lock input-icon"></i>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {isSignUp && (
            <>
              <div className="form-group">
                <label htmlFor="address">Delivery Street Address</label>
                <div className="input-icon-wrap">
                  <i className="fa-solid fa-location-dot input-icon"></i>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    placeholder="14 Kingsway Boulevard"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City / Region</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="London"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    placeholder="+44 7911 123456"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </>
          )}

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i> Processing...
              </>
            ) : isSignUp ? (
              "Create My Account"
            ) : (
              "Sign In to My Account"
            )}
          </button>
        </form>

        {/* Demo Account Quick Access Button */}
        <div className="demo-login-box">
          <p>Want to explore order receipts immediately?</p>
          <button type="button" className="demo-account-btn" onClick={handleQuickDemo} disabled={loading}>
            <i className="fa-solid fa-bolt"></i> One-Click Demo Client Account
          </button>
        </div>

        {/* Back Link */}
        <div className="auth-footer-nav">
          <Link to="/" className="auth-back-link">
            <i className="fa-solid fa-arrow-left"></i> Return to Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}