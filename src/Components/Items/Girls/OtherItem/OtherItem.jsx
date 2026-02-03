import { useRef, useState } from "react";

export function OtherItem() {
    const [scrollPosition, setScrollPosition] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [currentSeason, setCurrentSeason] = useState("Spring 2024");
    const [hoveredProduct, setHoveredProduct] = useState(null);
    const [autoScroll, setAutoScroll] = useState(true);
    const navigate = useNavigate();
    const seasonInterval = useRef(null);
    const autoScrollInterval = useRef(null);
    const nextProductsRef = useRef(null);


    const handleScroll = (direction) => {
        if (nextProductsRef.current) {
            const scrollAmount = 300;
            const newScrollPosition =
                direction === "left"
                    ? Math.max(0, scrollPosition - scrollAmount)
                    : Math.min(
                        nextProductsRef.current.scrollWidth -
                        nextProductsRef.current.clientWidth,
                        scrollPosition + scrollAmount
                    );

            setScrollPosition(newScrollPosition);
            setAutoScroll(false);
            setTimeout(() => setAutoScroll(true), 5000);
        }
    };
    return (
        <div className={`Next-Items ${isVisible ? "visible" : ""}`}>
            <div className="section-header">
                <h2 className="section-title">
                    Next <span className="highlight">Girls</span>
                    <div className="title-underline"></div>
                </h2>
                <div className="section-controls">
                    <button
                        className="scroll-btn left"
                        onClick={() => handleScroll("left")}
                        aria-label="Scroll left"
                    >
                        <i className="fa-solid fa-chevron-left"></i>
                    </button>
                    <button
                        className={`auto-scroll-toggle ${autoScroll ? "active" : ""}`}
                        onClick={toggleAutoScroll}
                        aria-label={`${autoScroll ? "Pause" : "Play"} auto scroll`}
                    >
                        <i className={`fa-solid fa-${autoScroll ? "pause" : "play"}`}></i>
                    </button>
                    <button
                        className="scroll-btn right"
                        onClick={() => handleScroll("right")}
                        aria-label="Scroll right"
                    >
                        <i className="fa-solid fa-chevron-right"></i>
                    </button>
                </div>
            </div>

            <p className="section-subtitle">
                Trending styles your little one will love
            </p>

            <div
                className="Next-Img"
                ref={nextProductsRef}
                onMouseEnter={() => setAutoScroll(false)}
                onMouseLeave={() => setAutoScroll(true)}
            >
                {nextProducts.map((product, index) => (
                    <div
                        className={`Names-Img ${isVisible ? "animate" : ""}`}
                        key={product.id || index}
                        style={{ animationDelay: `${index * 0.1}s` }}
                        onClick={() => handleProductClick(product)}
                        onMouseEnter={() => setHoveredProduct(product.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                        role="button"
                        tabIndex={0}
                        aria-label={`View ${product.itemName}`}
                        onKeyDown={(e) =>
                            e.key === "Enter" && handleProductClick(product)
                        }
                    >
                        <div className="product-image-wrapper">
                            <div className="image-loader">
                                <div className="loader-spinner"></div>
                            </div>
                            <img
                                src={product.imgPth}
                                alt={product.itemName}
                                loading="lazy"
                                onLoad={(e) => {
                                    e.target.classList.add("loaded");
                                    e.target.previousElementSibling.style.display = "none";
                                }}
                                onError={(e) => {
                                    e.target.src =
                                        "https://via.placeholder.com/150?text=Product";
                                    e.target.classList.add("error");
                                }}
                            />

                            {/* Product overlay */}
                            <div className="product-overlay"></div>

                            {/* Quick action buttons on hover */}
                            {hoveredProduct === product.id && (
                                <div className="product-hover-actions">
                                    <button
                                        className="quick-view-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Dispatch quick view event
                                            const event = new CustomEvent("quickView", {
                                                detail: product,
                                            });
                                            window.dispatchEvent(event);
                                        }}
                                        aria-label={`Quick view ${product.itemName}`}
                                    >
                                        <i className="fa-solid fa-eye"></i>
                                    </button>
                                    <button
                                        className="favorite-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Add to favorites logic
                                        }}
                                        aria-label="Add to favorites"
                                    >
                                        <i className="fa-regular fa-heart"></i>
                                    </button>
                                </div>
                            )}

                            {/* Product badge */}
                            {product.badge && (
                                <div className="product-badge">{product.badge}</div>
                            )}
                        </div>

                        <div className="product-info">
                            <p className="product-name">{product.itemName}</p>

                            <div className="product-meta">
                                {product.price && (
                                    <span className="product-price">€{product.price}</span>
                                )}

                                <div className="product-rating">
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star-half"></i>
                                    <span className="rating-count">(24)</span>
                                </div>
                            </div>

                            <button
                                className="add-to-cart-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    // Add to cart logic
                                    const event = new CustomEvent("addToCart", {
                                        detail: product,
                                    });
                                    window.dispatchEvent(event);
                                }}
                                aria-label={`Add ${product.itemName} to cart`}
                            >
                                <i className="fa-solid fa-cart-shopping"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Scroll indicator */}
            <div className="scroll-indicator">
                <div className="scroll-track">
                    <div
                        className="scroll-thumb"
                        style={{
                            width: `${(nextProductsRef.current?.clientWidth /
                                nextProductsRef.current?.scrollWidth) *
                                100 || 0
                                }%`,
                            left: `${(scrollPosition /
                                (nextProductsRef.current?.scrollWidth -
                                    nextProductsRef.current?.clientWidth || 1)) *
                                (100 -
                                    ((nextProductsRef.current?.clientWidth /
                                        nextProductsRef.current?.scrollWidth) *
                                        100 || 0))
                                }%`,
                        }}
                    ></div>
                </div>
            </div>
        </div>
    )
}