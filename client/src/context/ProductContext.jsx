import { createContext, useState, useCallback } from "react";
import * as productService from "../services/productService.js";

export const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    minRating: "",
    sort: "newest",
    page: 1,
  });

  const updateFilters = useCallback((patch) => {
    setFilters((prev) => ({ ...prev, ...patch, page: patch.page ?? 1 }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: "",
      category: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      minRating: "",
      sort: "newest",
      page: 1,
    });
  }, []);

  const getProducts = useCallback((params) => productService.fetchProducts(params), []);

  const value = { filters, updateFilters, resetFilters, getProducts };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};
