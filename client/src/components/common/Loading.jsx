const Loading = ({ label = "Loading" }) => (
  <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 py-12">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
    <span className="text-sm text-slate-500 dark:text-slate-400">{label}...</span>
  </div>
);

export default Loading;
