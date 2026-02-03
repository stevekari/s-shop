import React, { useContext } from "react";
import "./Checkout.css";
import PaymentForm from "../../payments/Payments";
import { CartContext } from "../../../context/CartContext";

export default function CheckOut() {
  const { cart, removeFromCart, updateQuantity, getTotal } = useContext(CartContext);

  if (!cart.length)
    return (
      <div className="Checkout">
        <h2>Your cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );

  return (
    <div className="Checkout">
      <h2>Your cart</h2>

      <div className="Checkout-wrapper">
        {/* LEFT SIDE */}
        <div className="Checkout-items">
          {cart.map((item) => (
            <div key={item.id} className="Checkout-item">
              <img src={item.imgPth} alt={item.itemName} />

              <div className="Checkout-info">
                <h4>{item.itemName}</h4>
                <p>€ {item.newPrice}</p>

                <div className="Checkout-quantity">
                  <button onClick={() => updateQuantity(item.id, item.qty - 1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQuantity(item.id, item.qty + 1)}>+</button>
                </div>

                <button className="Remove-btn" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="Checkout-summary">
          <h3>Total: € {getTotal()}</h3>
          <PaymentForm />
        </div>
      </div>
    </div>
  );
}