import { forwardRef } from "react";
import { cn } from "../../utils/format";

export const Input = forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none ring-offset-white transition placeholder:text-slate-400 focus:border-[rgb(var(--primary))] focus:ring-2 focus:ring-[rgb(var(--primary))/0.2] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500",
      className,
    )}
    {...props}
  />
));

Input.displayName = "Input";
