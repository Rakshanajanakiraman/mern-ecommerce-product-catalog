import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../components/common/Loading.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import { fetchCategories } from "../services/productService.js";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories().then(setCategories).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading label="Loading categories" />;
  if (categories.length === 0) return <EmptyState title="No categories yet" />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-bold">Categories</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category._id}
            to={`/products?category=${category._id}`}
            className="focus-ring flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-6 text-center transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              {category.image && <img src={category.image} alt="" className="h-full w-full object-cover" />}
            </div>
            <span className="font-medium">{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
