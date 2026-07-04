import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../hooks/useWishlist.js";
import ProductCard from "../components/product/ProductCard.jsx";
import Loading from "../components/common/Loading.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import { fetchProductById } from "../services/productService.js";

const WishlistPage = () => {
  const { wishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wishlist.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all(wishlist.map((id) => fetchProductById(id).catch(() => null)))
      .then((results) => setProducts(results.filter(Boolean)))
      .finally(() => setLoading(false));
  }, [wishlist]);

  if (loading) return <Loading label="Loading wishlist" />;

  if (products.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title="Your wishlist is empty"
          message="Tap the heart on any product to save it here."
          action={<Link to="/products" className="focus-ring text-sm font-medium text-brand-600 hover:underline">Browse products</Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-bold">Your wishlist</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
