import { Button } from "../ui/Button";

export const EmptyState = ({ title, description, actionLabel, onAction }) => (
  <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
    <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
    {actionLabel ? (
      <Button className="mt-5" onClick={onAction}>
        {actionLabel}
      </Button>
    ) : null}
  </div>
);
