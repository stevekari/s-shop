import React, { useRef, useState, useEffect } from "react";
import ProductCard from "./ProductCard";

export default function ProductCarousel({ products, onProductClick }) {
    const [scrollPosition, setScrollPosition] = useState(0);
    const [autoScroll, setAutoScroll] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    const ref = useRef(null);
    const autoScrollInterval = useRef(null);

    useEffect(() => {
        if (autoScroll && ref.current) {
            autoScrollInterval.current = setInterval(() => {
                setScrollPosition(prev => {
                    const max = ref.current.scrollWidth - ref.current.clientWidth;
                    return prev >= max ? 0 : prev + 1;
                });
            }, 30);
        }

        return () => clearInterval(autoScrollInterval.current);
    }, [autoScroll]);

    useEffect(() => {
        if (ref.current) ref.current.scrollLeft = scrollPosition;
    }, [scrollPosition]);

    return (
        <div className={`Next-Items ${isVisible ? "visible" : ""}`}>
            <div className="section-header">
                <h2>Next <span className="highlight">Girls</span></h2>

                <div className="section-controls">
                    <button onClick={() => setScrollPosition(scrollPosition - 300)}>
                        <i className="fa-solid fa-chevron-left"></i>
                    </button>

                    <button className={autoScroll ? "active" : ""} onClick={() => setAutoScroll(!autoScroll)}>
                        <i className={`fa-solid fa-${autoScroll ? "pause" : "play"}`}></i>
                    </button>

                    <button onClick={() => setScrollPosition(scrollPosition + 300)}>
                        <i className="fa-solid fa-chevron-right"></i>
                    </button>
                </div>
            </div>

            <p>Trending styles your little one will love</p>

            <div
                className="Next-Img"
                ref={ref}
                onMouseEnter={() => setAutoScroll(false)}
                onMouseLeave={() => setAutoScroll(true)}
            >
                {products.map((p, i) => (
                    <ProductCard
                        key={p.id}
                        product={p}
                        onClick={() => onProductClick(p)}
                    />
                ))}
            </div>
        </div>
    );
}