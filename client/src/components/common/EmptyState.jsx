const EmptyState = ({ title = "Nothing here yet", message, action }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
    <h3 className="text-lg font-semibold">{title}</h3>
    {message && <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">{message}</p>}
    {action}
  </div>
);

export default EmptyState;
