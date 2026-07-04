export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "priceLowToHigh", label: "Price: Low to High" },
  { value: "priceHighToLow", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popularity", label: "Popularity" },
];

export const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export const ROLES = { ADMIN: "admin", CUSTOMER: "customer" };
