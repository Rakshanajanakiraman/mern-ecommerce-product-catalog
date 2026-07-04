import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../components/common/Loading.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import Button from "../components/common/Button.jsx";
import { formatPrice } from "../utils/formatPrice.js";
import { fetchProductById } from "../services/productService.js";
import { useCart } from "../hooks/useCart.js";
import { useWishlist } from "../hooks/useWishlist.js";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then(setProduct)
      .catch((err) => setError(err.message || "Product not found"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading label="Loading product" />;
  if (error || !product) return <EmptyState title="Product not found" message={error} />;

  const finalPrice = product.finalPrice ?? product.price;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
            {product.images?.[activeImage] ? (
              <img src={product.images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-400">No image</div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`focus-ring h-16 w-16 overflow-hidden rounded-md border-2 ${
                    activeImage === i ? "border-brand-600" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-slate-400">{product.brand}</p>
          <h1 className="font-display text-3xl font-bold">{product.name}</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            ⭐ {product.rating?.toFixed(1) ?? "0.0"} ({product.numReviews} reviews)
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(finalPrice)}</span>
            {product.discount > 0 && (
              <span className="text-slate-400 line-through">{formatPrice(product.price)}</span>
            )}
          </div>

          <p className="mt-4 text-slate-600 dark:text-slate-300">{product.description}</p>

          {product.specifications?.length > 0 && (
            <dl className="mt-6 space-y-1 text-sm">
              {product.specifications.map((spec) => (
                <div key={spec.key} className="flex gap-2">
                  <dt className="font-medium text-slate-500 dark:text-slate-400">{spec.key}:</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="mt-4 text-sm">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <label htmlFor="qty" className="sr-only">Quantity</label>
            <input
              id="qty"
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="focus-ring w-20 rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
            />
            <Button onClick={() => addItem(product._id, quantity)} disabled={product.stock === 0}>
              Add to cart
            </Button>
            <Button variant="ghost" onClick={() => toggleWishlist(product._id)}>
              {isWishlisted(product._id) ? "♥ Wishlisted" : "♡ Add to wishlist"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
