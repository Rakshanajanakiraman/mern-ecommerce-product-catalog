import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { formatPrice } from "../utils/formatPrice.js";
import Button from "../components/common/Button.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import { useAuth } from "../hooks/useAuth.js";

const TAX_RATE = 0.08;
const FLAT_SHIPPING = 5.99;
const FREE_SHIPPING_THRESHOLD = 75;

const CartPage = () => {
  const { cart, subtotal, updateItem, removeItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const tax = +(subtotal * TAX_RATE).toFixed(2);
  const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = +(subtotal + tax + shipping).toFixed(2);

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title="Your cart is empty"
          message="Browse the catalog and add something you'll love."
          action={<Link to="/products" className="focus-ring text-sm font-medium text-brand-600 hover:underline">Shop products</Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
      <div className="space-y-4 md:col-span-2">
        <h1 className="font-display text-2xl font-bold">Your cart</h1>
        {cart.items.map((item) => (
          <div key={item.product._id} className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
              {item.product.images?.[0] && (
                <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium">{item.product.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{formatPrice(item.price)}</p>
            </div>
            <label htmlFor={`qty-${item.product._id}`} className="sr-only">Quantity</label>
            <input
              id={`qty-${item.product._id}`}
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateItem(item.product._id, Math.max(1, Number(e.target.value)))}
              className="focus-ring w-16 rounded-lg border border-slate-300 px-2 py-1 text-center dark:border-slate-700 dark:bg-slate-900"
            />
            <button
              onClick={() => removeItem(item.product._id)}
              className="focus-ring rounded-md px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="h-fit rounded-xl border border-slate-200 p-6 dark:border-slate-800">
        <h2 className="mb-4 font-display text-lg font-bold">Order summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Tax</dt><dd>{formatPrice(tax)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
          <div className="flex justify-between border-t border-slate-200 pt-2 font-semibold dark:border-slate-800">
            <dt>Total</dt><dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <Button
          className="mt-4 w-full"
          onClick={() => (isAuthenticated ? navigate("/orders") : navigate("/login"))}
        >
          Checkout
        </Button>
      </div>
    </div>
  );
};

export default CartPage;
