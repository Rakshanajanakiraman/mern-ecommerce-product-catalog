import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/common/Loading.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import Button from "../components/common/Button.jsx";
import { formatPrice } from "../utils/formatPrice.js";
import { fetchOrders, placeOrder } from "../services/orderService.js";
import { useCart } from "../hooks/useCart.js";

const statusColors = {
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  shipped: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  delivered: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const { cart, refetch } = useCart();

  const loadOrders = () => {
    setLoading(true);
    fetchOrders().then(setOrders).finally(() => setLoading(false));
  };

  useEffect(loadOrders, []);

  const handleCheckout = async () => {
    setPlacing(true);
    try {
      await placeOrder({ shippingAddress: {} });
      await refetch();
      loadOrders();
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <Loading label="Loading orders" />;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Your orders</h1>
        {cart.items.length > 0 && (
          <Button onClick={handleCheckout} disabled={placing}>
            {placing ? "Placing order..." : "Place order from cart"}
          </Button>
        )}
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          message="Add items to your cart and check out to see them here."
          action={<Link to="/products" className="focus-ring text-sm font-medium text-brand-600 hover:underline">Shop products</Link>}
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Order #{order._id.slice(-6).toUpperCase()} · {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusColors[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                {order.items.map((item) => (
                  <li key={item.product} className="flex justify-between">
                    <span>{item.name} × {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-slate-200 pt-2 text-right font-semibold dark:border-slate-800">
                Total: {formatPrice(order.total)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
