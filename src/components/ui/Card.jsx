import { cn } from "../../utils/format";

export const Card = ({ className, children }) => (
  <section className={cn("rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900", className)}>{children}</section>
);
