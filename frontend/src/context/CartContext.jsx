import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("kalptree-cart") || "[]"); }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem("kalptree-cart", JSON.stringify(items)), [items]);

  const add = (product, quantity = 1) => setItems(current => {
    const found = current.find(item => item.id === product.id);
    if (found) return current.map(item => item.id === product.id
      ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item);
    return [...current, { ...product, quantity: Math.min(quantity, product.stock) }];
  });
  const update = (id, quantity) => setItems(current => current
    .map(item => item.id === id ? { ...item, quantity } : item)
    .filter(item => item.quantity > 0));
  const remove = id => setItems(current => current.filter(item => item.id !== id));
  const clear = () => setItems([]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const value = useMemo(() => ({ items, add, update, remove, clear, count, subtotal }), [items, count, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
