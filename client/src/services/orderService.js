import api from "./api.js";

export const fetchOrders = () => api.get("/orders").then((res) => res.data);
export const placeOrder = (payload) => api.post("/orders", payload).then((res) => res.data);
export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}`, { status }).then((res) => res.data);
