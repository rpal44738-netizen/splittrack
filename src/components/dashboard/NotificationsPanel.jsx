import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, AlertTriangle, CheckCircle2, TrendingUp, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useBudgets } from "../../features/budgets/useBudgets";
import { useExpenses } from "../../features/expenses/useExpenses";
import { toCurrency } from "../../utils/format";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const getTimeSince = (dateStr) => {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const NotificationsPanel = ({ open, onClose }) => {
  const { user } = useAuth();
  const budgets = useBudgets(user.uid);
  const expenses = useExpenses(user.uid);
  const panelRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose]);

  // ── Build notification list ──────────────────────────────────────────────

  const notifications = [];

  // Over-budget alerts
  budgets.data.forEach((b) => {
    const pct = Math.round((b.spent / Math.max(1, b.limit)) * 100);
    if (pct >= 100) {
      notifications.push({
        id: `budget-over-${b.id}`,
        type: "danger",
        icon: <AlertTriangle className="h-4 w-4" />,
        title: `${b.category} budget exceeded`,
        body: `You've spent ${toCurrency(b.spent)} of your ${toCurrency(b.limit)} limit (${pct}%).`,
        time: b.month,
      });
    } else if (pct >= 80) {
      notifications.push({
        id: `budget-warn-${b.id}`,
        type: "warning",
        icon: <TrendingUp className="h-4 w-4" />,
        title: `${b.category} budget at ${pct}%`,
        body: `Only ${toCurrency(b.limit - b.spent)} left this month. Consider slowing down.`,
        time: b.month,
      });
    }
  });

  // Latest 3 expenses as "activity" notifications
  expenses.data.slice(0, 3).forEach((e) => {
    notifications.push({
      id: `expense-${e.id}`,
      type: "info",
      icon: <CheckCircle2 className="h-4 w-4" />,
      title: `New expense: ${e.title}`,
      body: `${toCurrency(e.amount)} · ${e.category} · ${e.paymentMethod || "Cash"}`,
      time: e.date,
    });
  });

  const TYPE_STYLES = {
    danger:  "bg-red-500/10 text-[rgb(var(--danger))]",
    warning: "bg-orange-500/10 text-orange-500",
    info:    "bg-blue-500/10 text-blue-500",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="absolute right-0 top-12 w-80 surface shadow-2xl z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[rgb(var(--border))]">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[rgb(var(--text-muted))]" />
              <span className="text-sm font-bold">Notifications</span>
              {notifications.length > 0 && (
                <span className="h-5 min-w-[1.25rem] px-1.5 rounded-full bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))] text-[10px] font-bold flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))] transition-colors p-1 rounded-lg hover:bg-[rgb(var(--bg-muted))]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-[360px] overflow-y-auto divide-y divide-[rgb(var(--border))]">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3 text-[rgb(var(--text-muted))]">
                <div className="h-12 w-12 rounded-full bg-[rgb(var(--bg-muted))] flex items-center justify-center">
                  <Bell className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium">You're all caught up!</p>
                <p className="text-xs text-center px-6">Budget alerts and activity will appear here.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-[rgb(var(--bg-muted))] transition-colors cursor-default"
                >
                  <div className={`mt-0.5 h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${TYPE_STYLES[n.type]}`}>
                    {n.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold leading-snug">{n.title}</p>
                    <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5 leading-relaxed">{n.body}</p>
                    <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-wider mt-1">
                      {getTimeSince(n.time)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="px-4 py-2.5 border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-muted))]">
              <p className="text-[10px] text-center text-[rgb(var(--text-muted))] uppercase tracking-widest font-bold">
                {notifications.length} alert{notifications.length !== 1 ? "s" : ""} · Budget overruns + recent activity
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
