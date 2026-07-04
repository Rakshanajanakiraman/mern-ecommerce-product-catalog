import { useEffect, useState, useContext } from "react";
import ProductCard from "../components/product/ProductCard.jsx";
import Loading from "../components/common/Loading.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import { ProductContext } from "../context/ProductContext.jsx";
import { SORT_OPTIONS } from "../constants/index.js";
import { fetchCategories } from "../services/productService.js";

const Products = () => {
  const { filters, updateFilters, getProducts } = useContext(ProductContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const debouncedSearch = useDebounce(filters.search, 400);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getProducts({ ...filters, search: debouncedSearch })
      .then((data) => {
        setProducts(data.products);
        setPages(data.pages);
      })
      .catch((err) => setError(err.message || "Could not load products"))
      .finally(() => setLoading(false));
  }, [debouncedSearch, filters.category, filters.brand, filters.minPrice, filters.maxPrice, filters.minRating, filters.sort, filters.page]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-bold">All products</h1>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="search"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => updateFilters({ search: e.target.value })}
          aria-label="Search products"
          className="focus-ring rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900 lg:col-span-2"
        />
        <select
          value={filters.category}
          onChange={(e) => updateFilters({ category: e.target.value })}
          aria-label="Filter by category"
          className="focus-ring rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Min rating"
          min="0"
          max="5"
          value={filters.minRating}
          onChange={(e) => updateFilters({ minRating: e.target.value })}
          aria-label="Minimum rating"
          className="focus-ring rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <select
          value={filters.sort}
          onChange={(e) => updateFilters({ sort: e.target.value })}
          aria-label="Sort products"
          className="focus-ring rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loading label="Loading products" />
      ) : error ? (
        <EmptyState title="Couldn't load products" message={error} />
      ) : products.length === 0 ? (
        <EmptyState title="No products found" message="Try a different search or clear your filters." />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {pages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => updateFilters({ page: p })}
                  aria-current={filters.page === p ? "page" : undefined}
                  className={`focus-ring rounded-md px-3 py-1.5 text-sm ${
                    filters.page === p ? "bg-brand-600 text-white" : "bg-slate-100 dark:bg-slate-800"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;
