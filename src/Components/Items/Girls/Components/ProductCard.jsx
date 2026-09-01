import React, { useState, useContext } from "react";
import { CartContext } from "../../../../context/CartContext";
import { useLanguage } from "../../../../context/LanguageContext";

export default function ProductCard({ product, onClick }) {
    const { addToCart } = useContext(CartContext);
    const { translateProduct } = useLanguage();
    const [hover, setHover] = useState(false);

    const tp = translateProduct(product);

    return (
        <div
            className="Names-Img"
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <div className="product-image-wrapper">
                <img
                    src={product.imgPth}
                    alt={tp.itemName}
                    loading="lazy"
                    onError={e => e.target.src = "https://via.placeholder.com/150?text=Product"}
                />

                {hover && (
                    <div className="product-hover-actions">
                        <button onClick={e => e.stopPropagation()}>
                            <i className="fa-solid fa-eye"></i>
                        </button>
                        <button onClick={e => e.stopPropagation()}>
                            <i className="fa-regular fa-heart"></i>
                        </button>
                    </div>
                )}

                {product.badge && <div className="product-badge">{product.badge}</div>}
            </div>

            <div className="product-info">
                <p>{tp.itemName}</p>
                {product.price && <span>€{product.price}</span>}

                <button onClick={e => { e.stopPropagation(); addToCart(tp); }}>
                    <i className="fa-solid fa-cart-shopping"></i>
                </button>
            </div>
        </div>
    );
}