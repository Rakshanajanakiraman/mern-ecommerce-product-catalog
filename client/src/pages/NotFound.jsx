import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <p className="font-display text-6xl font-bold text-brand-600">404</p>
    <h1 className="mt-2 text-xl font-semibold">Page not found</h1>
    <p className="mt-2 text-slate-500 dark:text-slate-400">The page you're looking for doesn't exist.</p>
    <Link to="/" className="focus-ring mt-6 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
      Back home
    </Link>
  </div>
);

export default NotFound;
