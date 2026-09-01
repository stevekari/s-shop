import React, { useState, useEffect, useContext } from "react";
import "./Navbar.css";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();

  const { cart } = useContext(CartContext);
  const { user, isAuthenticated, logout } = useAuth();
  const { currentLang, changeLanguage, t, languages } = useLanguage();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close drawer on route change or Escape
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navItems = [
    { path: "/", label: t.sale, icon: "fa-solid fa-fire", isSale: true },
    { path: "/girls", label: t.girls, icon: "fa-solid fa-person-dress" },
    { path: "/boys", label: t.boys, icon: "fa-solid fa-child" },
    { path: "/baby", label: t.baby, icon: "fa-solid fa-baby" },
    { path: "/women", label: t.women, icon: "fa-solid fa-person-dress-simple" },
    { path: "/men", label: t.men, icon: "fa-solid fa-person" },
    { path: "/brands", label: t.brands, icon: "fa-solid fa-tags" },
  ];

  const allPagesList = [
    { path: "/", label: t.home, icon: "fa-solid fa-house" },
    { path: "/", label: t.sale, icon: "fa-solid fa-fire", isSale: true },
    { path: "/girls", label: t.girls, icon: "fa-solid fa-person-dress" },
    { path: "/boys", label: t.boys, icon: "fa-solid fa-child" },
    { path: "/baby", label: t.baby, icon: "fa-solid fa-baby" },
    { path: "/women", label: t.women, icon: "fa-solid fa-person-dress-simple" },
    { path: "/men", label: t.men, icon: "fa-solid fa-person" },
    { path: "/brands", label: t.brands, icon: "fa-solid fa-tags" },
    { path: "/account", label: t.ordersAndReceipts, icon: "fa-solid fa-receipt" },
  ];

  return (
    <>
      <header className={`Navbar-Header ${isScrolled ? "scrolled" : ""}`}>
        <div className="Containers">
          {/* Top Bar with Language Selector (EN, ES, FR, DE, PR) */}
          <div className="Top-Bar">
            <p className="top-bar-shipping-text">
              <i className="fa-solid fa-truck-fast"></i> {t.freeShippingNotice}
            </p>
            <div className="top-bar-lang-picker">
              <span className="lang-label-icon" title="Change Language">
                <i className="fa-solid fa-globe"></i>
              </span>
              <div className="lang-pills-row">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className={`lang-pill-btn ${currentLang === l.code ? "active" : ""}`}
                    onClick={() => changeLanguage(l.code)}
                    title={l.label}
                  >
                    <span className="lang-flag-emoji">{l.flag}</span>
                    <span className="lang-code-text">{l.code}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Navbar */}
          <div className="Navbar-Container">
            {/* Universal Menu Toggle Button (Prominent for Mobile, Tablet & Small Devices) */}
            <button
              type="button"
              className="Universal-Menu-Toggle"
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              aria-label="Toggle navigation menu"
            >
              <i className="fa-solid fa-bars"></i>
              <span className="toggle-btn-text">Menu</span>
            </button>

            {/* Logo */}
            <div className="Logo-Container">
              <Link to="/" className="Logo-Link" aria-label="Stephen Shop Home">
                <span className="Logo-Text">Stephen Shop</span>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="Input-Sec">
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                aria-label="Search products"
              />
              <button className="Search-Button" aria-label="Search">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>

            {/* Desktop Icons */}
            <div className="Icons">
              <button className="Icon-Button" aria-label="Wishlist">
                <i className="fa-regular fa-heart"></i>
                <span className="Icon-Label">{t.wishlist}</span>
              </button>
              <Link to={isAuthenticated ? "/account" : "/login"}>
                <button className="Icon-Button" aria-label="Account">
                  <i className="fa-regular fa-user"></i>
                  <span className="Icon-Label">
                    {isAuthenticated
                      ? user?.name?.split(" ")[0] || t.account
                      : t.account}
                  </span>
                </button>
              </Link>
              <Link to="/checkout">
                <button className="Icon-Button" aria-label="Cart">
                  <i className="fa-solid fa-bag-shopping"></i>
                  <span className="Icon-Label">{t.cart}</span>
                  <span className="Cart-Count">{cart.length}</span>
                </button>
              </Link>
              <Link to="/checkout">
                <button className="Checkout-Button">{t.checkout}</button>
              </Link>
            </div>
          </div>

          {/* Inline Category Links */}
          <div className="Links-Scroll-Wrapper">
            <nav className="Links">
              {navItems.map((item) => {
                const isActive =
                  item.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path + item.label}
                    to={item.path}
                    className={`nav-link-pill ${item.isSale ? "sales" : ""} ${
                      isActive ? "active" : ""
                    }`}
                  >
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* =======================================================
          MOBILE & SMALL DEVICE SIDE DRAWER MENU (Access all files/pages)
      ======================================================= */}
      {isDrawerOpen && (
        <div
          className="Drawer-Backdrop"
          onClick={() => setIsDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`Universal-Drawer ${isDrawerOpen ? "open" : ""}`} aria-label="Main menu drawer">
        {/* Drawer Header */}
        <div className="Drawer-Header">
          <div className="Drawer-Brand">
            <span className="Drawer-Logo">Stephen Shop</span>
            <span className="Drawer-Sub">All Departments & Pages</span>
          </div>
          <button
            type="button"
            className="Drawer-Close-Btn"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Drawer Language Switcher */}
        <div className="Drawer-Section">
          <div className="Drawer-Section-Title">
            <i className="fa-solid fa-globe"></i> {t.switchLanguage}
          </div>
          <div className="Drawer-Lang-Grid">
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`drawer-lang-btn ${currentLang === l.code ? "active" : ""}`}
                onClick={() => changeLanguage(l.code)}
              >
                <span className="lang-flag">{l.flag}</span>
                <span className="lang-title">{l.label}</span>
                <span className="lang-tag">{l.code}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Drawer All Departments & Pages */}
        <div className="Drawer-Section">
          <div className="Drawer-Section-Title">
            <i className="fa-solid fa-layer-group"></i> {t.departments}
          </div>
          <nav className="Drawer-Nav-List">
            {allPagesList.map((item) => (
              <Link
                key={item.path + item.label}
                to={item.path}
                className={`drawer-nav-item ${item.isSale ? "sales" : ""}`}
                onClick={() => setIsDrawerOpen(false)}
              >
                <div className="drawer-item-left">
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </div>
                <i className="fa-solid fa-chevron-right drawer-arrow"></i>
              </Link>
            ))}
          </nav>
        </div>

        {/* Drawer User Actions */}
        <div className="Drawer-Section">
          <div className="Drawer-Section-Title">
            <i className="fa-solid fa-user-gear"></i> {t.quickActions}
          </div>
          <div className="Drawer-Nav-List">
            <Link
              to={isAuthenticated ? "/account" : "/login"}
              className="drawer-nav-item"
              onClick={() => setIsDrawerOpen(false)}
            >
              <div className="drawer-item-left">
                <i className="fa-solid fa-user"></i>
                <span>{isAuthenticated ? `${t.myAccount} (${user?.name?.split(" ")[0]})` : t.login}</span>
              </div>
              <i className="fa-solid fa-chevron-right drawer-arrow"></i>
            </Link>
            <Link
              to="/account"
              className="drawer-nav-item"
              onClick={() => setIsDrawerOpen(false)}
            >
              <div className="drawer-item-left">
                <i className="fa-solid fa-file-invoice-dollar"></i>
                <span>{t.ordersAndReceipts}</span>
              </div>
              <i className="fa-solid fa-chevron-right drawer-arrow"></i>
            </Link>
            <Link
              to="/checkout"
              className="drawer-nav-item"
              onClick={() => setIsDrawerOpen(false)}
            >
              <div className="drawer-item-left">
                <i className="fa-solid fa-bag-shopping"></i>
                <span>{t.cart} ({cart.length})</span>
              </div>
              <span className="drawer-cart-badge">{cart.length}</span>
            </Link>
          </div>
        </div>

        {/* Drawer Support Footer */}
        <div className="Drawer-Footer">
          <div className="drawer-support-box">
            <i className="fa-solid fa-headset"></i>
            <div>
              <strong>{t.customerSupport}</strong>
              <p>support@stephenshop.com</p>
            </div>
          </div>
          {isAuthenticated && (
            <button
              type="button"
              className="drawer-logout-btn"
              onClick={() => {
                logout();
                setIsDrawerOpen(false);
              }}
            >
              <i className="fa-solid fa-right-from-bracket"></i> {t.signOut}
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
