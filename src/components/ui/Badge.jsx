import { cn } from "../../utils/format";

const tones = {
  neutral: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  danger: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

export const Badge = ({ tone = "neutral", children, className }) => (
  <span className={cn("inline-flex items-center rounded-full px-2 py-1 text-xs font-medium", tones[tone], className)}>{children}</span>
);
