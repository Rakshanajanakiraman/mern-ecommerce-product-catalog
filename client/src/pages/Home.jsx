import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/product/ProductCard.jsx";
import Loading from "../components/common/Loading.jsx";
import { fetchProducts } from "../services/productService.js";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts({ sort: "rating", limit: 4 })
      .then((data) => setFeatured(data.products))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-br from-brand-50 to-white px-4 py-20 text-center dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 sm:px-6">
        <h1 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Shop products worth keeping
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-300">
          Search, filter, and compare across every category — then check out in under a minute.
        </p>
        <Link
          to="/products"
          className="focus-ring mt-8 inline-flex rounded-lg bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
        >
          Browse products
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Featured products</h2>
          <Link to="/products" className="text-sm font-medium text-brand-600 hover:underline">
            View all
          </Link>
        </div>
        {loading ? (
          <Loading label="Loading featured products" />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
