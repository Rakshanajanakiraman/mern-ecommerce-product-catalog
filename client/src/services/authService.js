import api from "./api.js";

export const register = (payload) => api.post("/auth/register", payload).then((res) => res.data);
export const login = (payload) => api.post("/auth/login", payload).then((res) => res.data);
export const getProfile = () => api.get("/auth/profile").then((res) => res.data);
