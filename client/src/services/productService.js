import api from "./api.js";

export const fetchProducts = (params) => api.get("/products", { params }).then((res) => res.data);
export const fetchProductById = (id) => api.get(`/products/${id}`).then((res) => res.data);
export const createProduct = (payload) => api.post("/products", payload).then((res) => res.data);
export const updateProduct = (id, payload) => api.put(`/products/${id}`, payload).then((res) => res.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((res) => res.data);
export const fetchCategories = () => api.get("/categories").then((res) => res.data);
