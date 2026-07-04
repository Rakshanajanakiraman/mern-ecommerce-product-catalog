import { Link } from "react-router-dom";
import { useState } from "react";
import { formatPrice } from "../../utils/formatPrice.js";
import { useWishlist } from "../../hooks/useWishlist.js";
import { useCart } from "../../hooks/useCart.js";

const ProductCard = ({ product }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const finalPrice = product.finalPrice ?? product.price;
  const hasDiscount = product.discount > 0;

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addItem(product._id, 1);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <button
        onClick={() => toggleWishlist(product._id)}
        aria-label={isWishlisted(product._id) ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={isWishlisted(product._id)}
        className="focus-ring absolute right-2 top-2 z-10 rounded-full bg-white/90 p-1.5 text-lg dark:bg-slate-900/90"
      >
        {isWishlisted(product._id) ? "♥" : "♡"}
      </button>

      <Link to={`/product/${product._id}`} className="focus-ring block">
        <div className="aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">No image</div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">{product.brand}</p>
          <h3 className="line-clamp-1 font-medium">{product.name}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-semibold">{formatPrice(finalPrice)}</span>
            {hasDiscount && (
              <span className="text-sm text-slate-400 line-through">{formatPrice(product.price)}</span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ⭐ {product.rating?.toFixed(1) ?? "0.0"} · {product.stock > 0 ? "In stock" : "Out of stock"}
          </p>
        </div>
      </Link>

      <div className="p-4 pt-0">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || adding}
          className="focus-ring w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {adding ? "Adding..." : "Add to cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
