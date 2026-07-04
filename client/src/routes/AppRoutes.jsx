import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import ProtectedRoute from "../components/common/ProtectedRoute.jsx";
import Loading from "../components/common/Loading.jsx";

const Home = lazy(() => import("../pages/Home.jsx"));
const Products = lazy(() => import("../pages/Products.jsx"));
const ProductDetail = lazy(() => import("../pages/ProductDetail.jsx"));
const Categories = lazy(() => import("../pages/Categories.jsx"));
const Cart = lazy(() => import("../pages/Cart.jsx"));
const Wishlist = lazy(() => import("../pages/Wishlist.jsx"));
const Login = lazy(() => import("../pages/Login.jsx"));
const Register = lazy(() => import("../pages/Register.jsx"));
const Profile = lazy(() => import("../pages/Profile.jsx"));
const Orders = lazy(() => import("../pages/Orders.jsx"));
const About = lazy(() => import("../pages/About.jsx"));
const Contact = lazy(() => import("../pages/Contact.jsx"));
const NotFound = lazy(() => import("../pages/NotFound.jsx"));
const AdminDashboard = lazy(() => import("../pages/admin/Dashboard.jsx"));

const AppRoutes = () => (
  <Suspense fallback={<Loading label="Loading page" />}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="categories" element={<Categories />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />

        {/* Protected: any authenticated user */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Orders />} />
        </Route>

        {/* Protected: admin only */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="admin" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </Suspense>
);

export default AppRoutes;
