import { useContext } from "react";
import { CartIcon } from "./IconItems";
import { CartContext } from "../../context/CartContext";

export function CartHeader() {
    const { cart, clearCart } = useContext(CartContext)
    return (
        <div className="cart-header">
            <div className="cart-title-section">
                <h1 className="cart-title">
                    <CartIcon />
                    Your Shopping Cart
                    <span className="cart-count-badge">{cart.length} items</span>
                </h1>
                <p className="cart-subtitle">
                    Review your items and proceed to checkout
                </p>
            </div>
            <button className="clear-cart-btn" onClick={clearCart}>
                <i className="fa-solid fa-trash"></i> Clear Cart
            </button>
        </div>
    )
}