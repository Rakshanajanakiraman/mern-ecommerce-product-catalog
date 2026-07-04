import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
      <div>
        <p className="font-display text-lg font-bold text-brand-600">Catalog</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Curated products, fast search, and a checkout that gets out of your way.
        </p>
      </div>
      <div className="text-sm">
        <p className="mb-2 font-semibold">Shop</p>
        <ul className="space-y-1 text-slate-500 dark:text-slate-400">
          <li><Link to="/products" className="hover:text-brand-600">All products</Link></li>
          <li><Link to="/categories" className="hover:text-brand-600">Categories</Link></li>
          <li><Link to="/wishlist" className="hover:text-brand-600">Wishlist</Link></li>
        </ul>
      </div>
      <div className="text-sm">
        <p className="mb-2 font-semibold">Company</p>
        <ul className="space-y-1 text-slate-500 dark:text-slate-400">
          <li><Link to="/about" className="hover:text-brand-600">About</Link></li>
          <li><Link to="/contact" className="hover:text-brand-600">Contact</Link></li>
        </ul>
      </div>
    </div>
    <p className="border-t border-slate-200 py-4 text-center text-xs text-slate-400 dark:border-slate-800">
      © {new Date().getFullYear()} Catalog. All rights reserved.
    </p>
  </footer>
);

export default Footer;
