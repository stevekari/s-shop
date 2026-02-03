import React, { useContext, useEffect, useState } from "react";
import { products } from "../../../data";
import "./Cards.css";
import { CartContext } from "../../../context/CartContext";

export default function Cards() {
    const [loaded, setLoaded] = useState(false);
    const [favorites, setFavorites] = useState({});
    const [hoveredCard, setHoveredCard] = useState(null);
    const [quickView, setQuickView] = useState(null);

    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || {};
        setFavorites(savedFavorites);

        setTimeout(() => setLoaded(true), 100);
    }, []);

    const toggleFavorite = (id, e) => {
        e.stopPropagation();
        const updated = { ...favorites };

        updated[id] ? delete updated[id] : (updated[id] = true);

        setFavorites(updated);
        localStorage.setItem("favorites", JSON.stringify(updated));

        const heartIcon = e.currentTarget.querySelector("i");
        heartIcon.style.transform = "scale(1.5)";
        setTimeout(() => (heartIcon.style.transform = "scale(1)"), 300);
    };

    const handleAddToCart = (product, e) => {
        e.stopPropagation();
        addToCart(product);

        const button = e.currentTarget;
        button.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        button.style.background = "linear-gradient(to right, #27ae60, #2ecc71)";

        const cartIcon = document.querySelector(".cart-icon");
        if (cartIcon) {
            cartIcon.classList.add("animate-bounce");
            setTimeout(() => cartIcon.classList.remove("animate-bounce"), 1000);
        }

        setTimeout(() => {
            button.innerHTML =
                '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';
            button.style.background =
                "linear-gradient(to right, #3498db, #2ecc71)";
        }, 1500);
    };

    const getPriceColor = (discount) => {
        if (discount > 30) return "#ff3838";
        if (discount > 15) return "#ff9f1a";
        return "#ff4757";
    };

    return (
        <div className="cards-container">
            <div className={`cards-grid ${loaded ? "loaded" : ""}`}>
                {products.map((product, index) => (
                    <div
                        className="card-item"
                        key={product.id || index}
                        style={{ animationDelay: `${index * 0.05}s` }}
                        onMouseEnter={() => setHoveredCard(product.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                        onClick={() => setQuickView(product)}
                        role="button"
                        tabIndex={0}
                        aria-label={`View ${product.itemName} details`}
                        onKeyDown={(e) => e.key === "Enter" && setQuickView(product)}
                    >
                        <div className="card-header">
                            <span className="item-category">
                                {product.category || "New Arrival"}
                            </span>

                            <button
                                className={`card-heart ${favorites[product.id] ? "active" : ""
                                    }`}
                                onClick={(e) => toggleFavorite(product.id, e)}
                            >
                                <i
                                    className={
                                        favorites[product.id]
                                            ? "fa-solid fa-heart"
                                            : "fa-regular fa-heart"
                                    }
                                ></i>
                            </button>
                        </div>

                        {product.tag && (
                            <div
                                className="product-tag"
                                style={{ backgroundColor: product.tagColor || "#ff4757" }}
                            >
                                {product.tag}
                            </div>
                        )}

                        <div className="card-image-container">
                            <div className="image-loader">
                                <div className="loader-spinner"></div>
                            </div>

                            <img
                                src={product.imgPth}
                                alt={product.itemName}
                                className="card-image"
                                loading="lazy"
                                onLoad={(e) => {
                                    e.target.classList.add("loaded");
                                    e.target.previousElementSibling.style.display = "none";
                                }}
                                onError={(e) => {
                                    e.target.src =
                                        "https://via.placeholder.com/300x300?text=Product+Image";
                                    e.target.classList.add("error");
                                }}
                            />

                            <div className="image-overlay">
                                <button
                                    className="quick-view-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setQuickView(product);
                                    }}
                                >
                                    <i className="fa-solid fa-eye"></i> Quick View
                                </button>
                            </div>

                            {hoveredCard === product.id && (
                                <div className="hover-indicator">
                                    <span className="hover-dot"></span>
                                    <span className="hover-dot"></span>
                                    <span className="hover-dot"></span>
                                </div>
                            )}
                        </div>

                        <div className="card-content">
                            <h3 className="item-name">{product.itemName}</h3>
                            <p className="item-description">{product.mes}</p>

                            <div className="rating-section">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => (
                                        <i
                                            key={i}
                                            className={`fa-solid fa-star ${i < (product.rating || 4) ? "filled" : ""
                                                }`}
                                        ></i>
                                    ))}
                                </div>
                                <span className="rating-count">
                                    ({product.reviews || 24})
                                </span>
                            </div>

                            <div className="price-container">
                                <div className="price-wrapper">
                                    {product.oldPrice && (
                                        <span className="old-price">€{product.oldPrice}</span>
                                    )}

                                    <span
                                        className="new-price"
                                        style={{ color: getPriceColor(product.discount || 0) }}
                                    >
                                        €{product.newPrice}
                                    </span>

                                    {product.shipping && (
                                        <span className="shipping-free">🚚 Free</span>
                                    )}
                                </div>

                                {product.discount && (
                                    <span
                                        className="discount-badge"
                                        style={{
                                            backgroundColor: getPriceColor(product.discount),
                                            transform:
                                                hoveredCard === product.id
                                                    ? "scale(1.1)"
                                                    : "scale(1)",
                                        }}
                                    >
                                        -{product.discount}%
                                    </span>
                                )}
                            </div>

                            <button
                                className="add-to-cart-btn"
                                onClick={(e) => handleAddToCart(product, e)}
                            >
                                <i className="fa-solid fa-cart-shopping"></i>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {quickView && (
                <div className="quick-view-modal" onClick={() => setQuickView(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setQuickView(null)}>
                            <i className="fa-solid fa-times"></i>
                        </button>

                        <div className="modal-body">
                            <div className="modal-image">
                                <img src={quickView.imgPth} alt={quickView.itemName} />
                            </div>

                            <div className="modal-details">
                                <h2>{quickView.itemName}</h2>
                                <p className="modal-description">
                                    {quickView.description || quickView.mes}
                                </p>

                                <div className="modal-price">
                                    <span className="modal-new-price">
                                        €{quickView.newPrice}
                                    </span>

                                    {quickView.oldPrice && (
                                        <span className="modal-old-price">
                                            €{quickView.oldPrice}
                                        </span>
                                    )}
                                </div>

                                <button
                                    className="modal-add-to-cart"
                                    onClick={() => addToCart(quickView)}
                                >
                                    <i className="fa-solid fa-cart-shopping"></i>
                                    Add to Cart – €{quickView.newPrice}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}