import { createContext, useState, useCallback, useContext, useEffect } from "react";
import * as cartService from "../services/cartService.js";
import { AuthContext } from "./AuthContext.jsx";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await cartService.fetchCart();
      setCart(data);
    } catch (err) {
      setError(err?.message || "Could not load cart");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const addItem = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      setError("Please sign in to add items to your cart.");
      return;
    }

    try {
      const data = await cartService.addCartItem(productId, quantity);
      setCart(data);
      setError(null);
    } catch (err) {
      setError(err?.message || "Could not add item to cart");
    }
  };

  const updateItem = async (productId, quantity) => {
    try {
      const data = await cartService.updateCartItem(productId, quantity);
      setCart(data);
      setError(null);
    } catch (err) {
      setError(err?.message || "Could not update cart");
    }
  };

  const removeItem = async (productId) => {
    try {
      const data = await cartService.removeCartItem(productId);
      setCart(data);
      setError(null);
    } catch (err) {
      setError(err?.message || "Could not remove item");
    }
  };

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = { cart, loading, error, itemCount, subtotal, addItem, updateItem, removeItem, refetch: loadCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
