import React, { useState, useContext } from "react";
import { CartContext } from "../../../../context/CartContext";


export default function ProductCard({ product, onClick }) {
    const { addToCart } = useContext(CartContext);
    const [hover, setHover] = useState(false);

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
                    alt={product.itemName}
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
                <p>{product.itemName}</p>
                {product.price && <span>€{product.price}</span>}

                <button onClick={e => { e.stopPropagation(); addToCart(product); }}>
                    <i className="fa-solid fa-cart-shopping"></i>
                </button>
            </div>
        </div>
    );
}