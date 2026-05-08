export const Field = ({ label, htmlFor, hint, error, children }) => (
  <div className="space-y-1.5">
    <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700 dark:text-slate-200">
      {label}
    </label>
    {children}
    {hint && !error ? <p className="text-xs text-slate-500 dark:text-slate-400">{hint}</p> : null}
    {error ? <p className="text-xs text-red-600 dark:text-red-400">{error}</p> : null}
  </div>
);
