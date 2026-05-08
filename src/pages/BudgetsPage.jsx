import { useMemo, useRef, useState } from "react";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { Skeleton } from "../components/ui/Skeleton";
import { useAuth } from "../context/AuthContext";
import { useBudgets } from "../features/budgets/useBudgets";
import { BudgetFormModal } from "../features/budgets/BudgetFormModal";
import { useToast } from "../context/ToastContext";
import { toCurrency } from "../utils/format";
import { Target, Plus, AlertCircle, CheckCircle2, MoreVertical, Trash2, Edit2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// ---------------------------------------------------------------------------
// Category emoji map
// ---------------------------------------------------------------------------
const EMOJI = {
  Food: "🍔", Travel: "✈️", Shopping: "🛍️", Utilities: "💡",
  Rent: "🏠", Entertainment: "🎬", Health: "🏥", Education: "📚", Other: "💸",
};
const getEmoji = (cat) => EMOJI[cat] || "📦";

// ---------------------------------------------------------------------------
// Per-card kebab menu
// ---------------------------------------------------------------------------
const BudgetMenu = ({ budget, onDelete, onEdit }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close when clicking outside
  const handleBlur = (e) => {
    if (!ref.current?.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <div className="relative" ref={ref} onBlur={handleBlur}>
      <button
        className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))] transition-colors p-1 rounded-lg hover:bg-[rgb(var(--bg-muted))]"
        onClick={() => setOpen((v) => !v)}
        aria-label="Budget options"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute right-0 top-7 z-50 w-36 surface shadow-xl rounded-xl overflow-hidden border border-[rgb(var(--border))]"
          >
            <button
              className="flex items-center gap-2 w-full px-3 py-2.5 text-sm hover:bg-[rgb(var(--bg-muted))] transition-colors"
              onMouseDown={() => { setOpen(false); onEdit(budget); }}
            >
              <Edit2 className="h-3.5 w-3.5 text-[rgb(var(--text-muted))]" /> Edit
            </button>
            <button
              className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
              onMouseDown={() => { setOpen(false); onDelete(budget); }}
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export const BudgetsPage = () => {
  const { user } = useAuth();
  const budgets = useBudgets(user.uid);
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const totals = useMemo(() => {
    const limit = budgets.data.reduce((sum, row) => sum + Number(row.limit || 0), 0);
    const spent = budgets.data.reduce((sum, row) => sum + Number(row.spent || 0), 0);
    return { limit, spent };
  }, [budgets.data]);

  if (budgets.error) {
    return <ErrorState message={budgets.error} onRetry={budgets.refresh} />;
  }

  const usagePercent = Math.min(100, (totals.spent / Math.max(1, totals.limit)) * 100);

  const handleSubmit = async (payload) => {
    if (editing) {
      await budgets.update(editing.id, payload);
      setEditing(null);
      toast.success("Budget updated", `${payload.category} budget saved.`);
    } else {
      await budgets.create(payload);
      toast.success("Budget created", `${payload.category} — limit set to ${toCurrency(payload.limit)}.`);
    }
  };

  const handleDelete = async (budget) => {
    await budgets.remove(budget.id);
    toast.info("Budget removed", `${budget.category} budget for ${budget.month} deleted.`);
  };

  const handleEdit = (budget) => {
    setEditing(budget);
    setOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">Define your limits. Optimize your spending.</p>
        </div>
        <Button
          size="md"
          className="btn-premium font-bold"
          onClick={() => { setEditing(null); setOpen(true); }}
        >
          <Plus className="h-4 w-4 mr-2" /> Add Budget
        </Button>
      </div>

      {/* ── Hero summary banner ── */}
      <div className="surface p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[rgb(var(--text-muted))]">
              Total monthly budget
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono">{toCurrency(totals.spent)}</span>
              <span className="text-[rgb(var(--text-muted))] text-xl">/ {toCurrency(totals.limit)}</span>
            </div>
            <p className="text-sm text-[rgb(var(--text-muted))]">
              You have{" "}
              <span className="font-bold text-[rgb(var(--text))]">
                {toCurrency(Math.max(0, totals.limit - totals.spent))}
              </span>{" "}
              remaining this month.
            </p>
          </div>

          <div className="flex-1 max-w-md w-full">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">
                {Math.round(usagePercent)}% Utilized
              </span>
              <span className="text-xs text-[rgb(var(--text-muted))]">
                {usagePercent > 80 ? "Approaching Limit" : "On Track"}
              </span>
            </div>
            <div className="h-3 w-full bg-[rgb(var(--bg-muted))] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${usagePercent}%` }}
                transition={{ duration: 1 }}
                className={`h-full ${
                  usagePercent > 90
                    ? "bg-[rgb(var(--danger))]"
                    : usagePercent > 70
                    ? "bg-orange-500"
                    : "bg-[rgb(var(--primary))]"
                }`}
              />
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-[linear-gradient(to_left,rgba(var(--primary),0.05),transparent)]" />
      </div>

      {/* ── Budget cards ── */}
      {budgets.loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 w-full rounded-2xl" />
          ))}
        </div>
      ) : budgets.data.length === 0 ? (
        <EmptyState
          title="No budgets configured"
          description="Create category budgets and receive early overrun visibility."
          actionLabel="Add budget"
          onAction={() => setOpen(true)}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {budgets.data.map((budget, idx) => {
            const usage = Math.round((budget.spent / Math.max(1, budget.limit)) * 100);
            return (
              <motion.div
                key={budget.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.07 }}
                className="surface p-6 group hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[rgb(var(--bg-muted))] flex items-center justify-center text-lg">
                      {getEmoji(budget.category)}
                    </div>
                    <div>
                      <h2 className="text-base font-bold">{budget.category}</h2>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-[rgb(var(--text-muted))]">
                        {budget.month}
                      </p>
                    </div>
                  </div>

                  <BudgetMenu
                    budget={budget}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <p className="text-sm font-bold font-mono">{toCurrency(budget.spent)}</p>
                    <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-widest">
                      of {toCurrency(budget.limit)}
                    </p>
                  </div>

                  <div className="h-2 w-full bg-[rgb(var(--bg-muted))] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, usage)}%` }}
                      className={`h-full ${
                        usage > 100
                          ? "bg-[rgb(var(--danger))]"
                          : usage > 85
                          ? "bg-orange-500"
                          : "bg-[rgb(var(--primary))]"
                      }`}
                    />
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[rgb(var(--text-muted))]">
                      {usage}% USED
                    </p>
                    {usage > 100 ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-[rgb(var(--danger))] uppercase tracking-widest">
                        <AlertCircle className="h-3 w-3" /> Over Budget
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-[rgb(var(--success))] uppercase tracking-widest">
                        <CheckCircle2 className="h-3 w-3" /> Healthy
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <BudgetFormModal
        open={open}
        editing={editing}
        onClose={() => { setOpen(false); setEditing(null); }}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
