import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useCart } from "../../hooks/useCart.js";
import { useTheme } from "../../hooks/useTheme.js";

const navLinkClass = ({ isActive }) =>
  `focus-ring rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "text-brand-600" : "text-slate-600 hover:text-brand-600 dark:text-slate-300"
  }`;

const Navbar = () => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="focus-ring rounded-md font-display text-xl font-bold text-brand-600">
          Catalog
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/products" className={navLinkClass}>Products</NavLink>
          <NavLink to="/categories" className={navLinkClass}>Categories</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          {isAdmin && <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="focus-ring rounded-md p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <Link to="/wishlist" aria-label="Wishlist" className="focus-ring rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            ♡
          </Link>

          <Link to="/cart" aria-label="Cart" className="focus-ring relative rounded-md p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            🛒
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className="focus-ring rounded-md px-3 py-2 text-sm font-medium hover:text-brand-600">
                Profile
              </Link>
              <button
                onClick={logout}
                className="focus-ring rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="focus-ring rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
