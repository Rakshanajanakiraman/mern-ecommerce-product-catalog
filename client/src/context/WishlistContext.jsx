import { createContext, useState, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

export const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);

  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) =>
        prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
    },
    [setWishlist]
  );

  const isWishlisted = (productId) => wishlist.includes(productId);

  const value = { wishlist, toggleWishlist, isWishlisted };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};
