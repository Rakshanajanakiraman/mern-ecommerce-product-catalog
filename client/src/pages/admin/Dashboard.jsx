import { useEffect, useState } from "react";
import Loading from "../../components/common/Loading.jsx";
import Button from "../../components/common/Button.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import api from "../../services/api.js";
import { fetchProducts, deleteProduct } from "../../services/productService.js";
import { fetchOrders, updateOrderStatus } from "../../services/orderService.js";
import { ORDER_STATUSES } from "../../constants/index.js";

const TABS = ["overview", "products", "orders", "users"];

const Dashboard = () => {
  const [tab, setTab] = useState("overview");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [productData, orderData, userData] = await Promise.all([
        fetchProducts({ limit: 100 }),
        fetchOrders(),
        api.get("/users").then((res) => res.data),
      ]);
      setProducts(productData.products);
      setOrders(orderData);
      setUsers(userData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleDeleteProduct = async (id) => {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  const handleStatusChange = async (id, status) => {
    const updated = await updateOrderStatus(id, status);
    setOrders((prev) => prev.map((o) => (o._id === id ? updated : o)));
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  if (loading) return <Loading label="Loading dashboard" />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-bold">Admin dashboard</h1>

      <div className="mb-6 flex gap-1 border-b border-slate-200 dark:border-slate-800">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            aria-current={tab === t ? "page" : undefined}
            className={`focus-ring rounded-t-md px-4 py-2 text-sm font-medium capitalize ${
              tab === t ? "border-b-2 border-brand-600 text-brand-600" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">Products</p>
            <p className="mt-1 text-2xl font-bold">{products.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">Orders</p>
            <p className="mt-1 text-2xl font-bold">{orders.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">Revenue</p>
            <p className="mt-1 text-2xl font-bold">{formatPrice(totalRevenue)}</p>
          </div>
        </div>
      )}

      {tab === "products" && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{formatPrice(p.price)}</td>
                  <td className="p-3">{p.stock}</td>
                  <td className="p-3">
                    <Button variant="danger" onClick={() => handleDeleteProduct(p._id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "orders" && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-3">#{o._id.slice(-6).toUpperCase()}</td>
                  <td className="p-3">{formatPrice(o.total)}</td>
                  <td className="p-3">
                    <label htmlFor={`status-${o._id}`} className="sr-only">Order status</label>
                    <select
                      id={`status-${o._id}`}
                      value={o.status}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      className="focus-ring rounded-md border border-slate-300 px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "users" && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3 capitalize">{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
