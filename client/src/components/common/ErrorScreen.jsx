const ErrorScreen = ({ message = "Something went wrong.", onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
    <p className="text-sm text-red-600 dark:text-red-400">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="focus-ring rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
      >
        Try again
      </button>
    )}
  </div>
);

export default ErrorScreen;
