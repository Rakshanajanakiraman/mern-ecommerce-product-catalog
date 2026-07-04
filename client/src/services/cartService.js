import api from "./api.js";

export const fetchCart = () => api.get("/cart").then((res) => res.data);
export const addCartItem = (productId, quantity = 1) =>
  api.post("/cart", { productId, quantity }).then((res) => res.data);
export const updateCartItem = (productId, quantity) =>
  api.put("/cart", { productId, quantity }).then((res) => res.data);
export const removeCartItem = (productId) =>
  api.delete("/cart", { data: { productId } }).then((res) => res.data);
