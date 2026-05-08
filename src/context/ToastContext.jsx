import { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from "lucide-react";

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const ToastContext = createContext(null);

// ---------------------------------------------------------------------------
// Internal toast renderer
// ---------------------------------------------------------------------------

const ICONS = {
  success: <CheckCircle2 className="h-4 w-4 shrink-0" />,
  error: <XCircle className="h-4 w-4 shrink-0" />,
  info: <Info className="h-4 w-4 shrink-0" />,
  warning: <AlertTriangle className="h-4 w-4 shrink-0" />,
};

const STYLES = {
  success: "bg-[rgb(var(--bg-elevated))] border-[rgb(var(--success))] text-[rgb(var(--success))]",
  error:   "bg-[rgb(var(--bg-elevated))] border-[rgb(var(--danger))]  text-[rgb(var(--danger))]",
  info:    "bg-[rgb(var(--bg-elevated))] border-blue-500              text-blue-500",
  warning: "bg-[rgb(var(--bg-elevated))] border-[rgb(var(--warning))] text-[rgb(var(--warning))]",
};

const ToastItem = ({ toast, onDismiss }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: -16, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -8, scale: 0.95 }}
    transition={{ type: "spring", stiffness: 380, damping: 30 }}
    className={`flex items-start gap-3 min-w-[280px] max-w-sm w-full px-4 py-3 rounded-xl border-l-4 shadow-lg ${STYLES[toast.type]}`}
  >
    <span className="mt-0.5">{ICONS[toast.type]}</span>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-bold text-[rgb(var(--text))] leading-snug">{toast.title}</p>
      {toast.message && (
        <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5 leading-relaxed">{toast.message}</p>
      )}
    </div>
    <button
      onClick={() => onDismiss(toast.id)}
      className="ml-1 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text))] transition-colors shrink-0 mt-0.5"
      aria-label="Dismiss"
    >
      <X className="h-3.5 w-3.5" />
    </button>
  </motion.div>
);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current[id]);
    delete timers.current[id];
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (type, title, message, duration = 4000) => {
      const id = crypto.randomUUID();
      setToasts((prev) => [...prev, { id, type, title, message }]);
      timers.current[id] = setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss],
  );

  const toast = {
    success: (title, message, duration) => push("success", title, message, duration),
    error:   (title, message, duration) => push("error",   title, message, duration),
    info:    (title, message, duration) => push("info",    title, message, duration),
    warning: (title, message, duration) => push("warning", title, message, duration),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}

      {/* Toast portal — top-right stack */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <div key={t.id} className="pointer-events-auto">
              <ToastItem toast={t} onDismiss={dismiss} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
};
