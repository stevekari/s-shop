import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = product => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);

      return [...prev, {
        id: product.id,
        itemName: product.name || product.itemName,
        newPrice: product.price || product.newPrice,
        imgPth: product.photo || product.image || product.imgPth,
        qty: 1
      }];
    });
  };

  const removeFromCart = id => setCart(prev => prev.filter(i => i.id !== id));

  const updateQuantity = (id, q) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, qty: Math.max(q, 1) } : i)
  );

  const clearCart = () => setCart([]);

  const getTotal = () =>
    cart
      .reduce((s, i) => {
        const priceNum =
          parseFloat(String(i.newPrice || "0").replace(/[^0-9.]/g, "")) || 0;
        return s + priceNum * (i.qty || 1);
      }, 0)
      .toFixed(2);

  return (
    <CartContext.Provider value={{
      cart, setCart, addToCart, removeFromCart, updateQuantity, clearCart, getTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}
