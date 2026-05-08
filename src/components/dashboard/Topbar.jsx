import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Search, Plus, User, LogOut, Settings } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useGroups } from "../../features/groups/useGroups";
import { useExpenses } from "../../features/expenses/useExpenses";
import { useBudgets } from "../../features/budgets/useBudgets";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Button } from "../ui/Button";
import { NotificationsPanel } from "./NotificationsPanel";
import { ProfileModal } from "../modals/ProfileModal";
import { ExpenseFormModal } from "../../features/expenses/ExpenseFormModal";
import { useToast } from "../../context/ToastContext";

export const Topbar = () => {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  // Data needed for "Add New" modal and notification badge count
  const groups = useGroups(user.uid);
  const expenses = useExpenses(user.uid);
  const budgets = useBudgets(user.uid);

  // Panel / modal open states
  const [profileOpen, setProfileOpen]           = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen]   = useState(false);
  const [addExpenseOpen, setAddExpenseOpen]       = useState(false);

  const profileRef = useRef(null);

  // Notification badge count — over-budget alerts + near-limit warnings
  const alertCount = budgets.data.filter((b) => {
    const pct = (b.spent / Math.max(1, b.limit)) * 100;
    return pct >= 80;
  }).length + Math.min(3, expenses.data.length);  // recent 3 expenses

  const handleAddExpense = async (payload) => {
    await expenses.create(payload);
    toast.success("Expense added", `"${payload.title}" was recorded.`);
  };

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    navigate("/auth/login", { replace: true });
  };

  const openProfileModal = () => {
    setProfileOpen(false);
    setProfileModalOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-40 glass border-b border-[rgb(var(--border))] h-16">
        <div className="h-full px-6 flex items-center justify-between">

          {/* ── Left: search bar ── */}
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[rgb(var(--text-muted))]" />
              <input
                type="text"
                placeholder="Search expenses, groups…"
                className="w-full pl-10 pr-4 py-2 bg-[rgb(var(--bg-muted))] border-transparent focus:bg-[rgb(var(--bg-elevated))] focus:border-[rgb(var(--primary))] rounded-lg text-sm transition-all focus:ring-0 focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.target.value.trim()) {
                    navigate("/app/expenses");
                    toast.info("Search on Expenses page", "Use the search bar there to filter your transactions.");
                    e.target.value = "";
                  }
                }}
              />
            </div>
          </div>

          {/* ── Right: actions ── */}
          <div className="flex items-center gap-2">

            {/* Bell icon */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="relative p-2 rounded-full"
                onClick={() => {
                  setNotificationsOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5 text-[rgb(var(--text-muted))]" />
                {alertCount > 0 && (
                  <span className="absolute top-1 right-1 h-4 min-w-[1rem] px-0.5 rounded-full bg-[rgb(var(--primary))] border-2 border-[rgb(var(--bg-elevated))] flex items-center justify-center text-[8px] font-bold text-[rgb(var(--primary-contrast))]">
                    {alertCount > 9 ? "9+" : alertCount}
                  </span>
                )}
              </Button>

              {/* Notifications dropdown */}
              <NotificationsPanel
                open={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
              />
            </div>

            <ThemeToggle />

            <div className="h-6 w-[1px] bg-[rgb(var(--border))] mx-1" />

            {/* Profile button + dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-3 p-1.5 rounded-full hover:bg-[rgb(var(--bg-muted))] transition-colors"
                aria-label="Profile menu"
              >
                <div className="h-8 w-8 rounded-full bg-[rgb(var(--primary))] flex items-center justify-center font-bold text-[rgb(var(--primary-contrast))] text-xs select-none">
                  {(user?.displayName?.[0] || user?.email?.[0] || "U").toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-bold leading-tight">{user?.displayName || "User"}</p>
                  <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-wider">Pro Account</p>
                </div>
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute right-0 mt-2 w-56 surface shadow-2xl p-2 z-50"
                  >
                    {/* User info header */}
                    <div className="px-3 py-2 mb-1 border-b border-[rgb(var(--border))]">
                      <p className="text-xs text-[rgb(var(--text-muted))]">Signed in as</p>
                      <p className="text-sm font-bold truncate">{user?.email}</p>
                    </div>

                    {/* Profile Settings */}
                    <button
                      onClick={openProfileModal}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[rgb(var(--bg-muted))] rounded-lg transition-colors"
                    >
                      <User className="h-4 w-4 text-[rgb(var(--text-muted))]" />
                      Profile Settings
                    </button>

                    {/* App Settings */}
                    <button
                      onClick={() => { setProfileOpen(false); navigate("/app/settings"); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[rgb(var(--bg-muted))] rounded-lg transition-colors"
                    >
                      <Settings className="h-4 w-4 text-[rgb(var(--text-muted))]" />
                      App Settings
                    </button>

                    <div className="my-1 h-px bg-[rgb(var(--border))]" />

                    {/* Sign out */}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-[rgb(var(--danger))] hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-6 w-[1px] bg-[rgb(var(--border))] mx-1" />

            {/* ── Add New button ── */}
            <Button
              size="sm"
              className="btn-premium hidden sm:flex font-bold"
              onClick={() => setAddExpenseOpen(true)}
            >
              <Plus className="h-4 w-4 mr-1.5" /> Add New
            </Button>
          </div>
        </div>
      </header>

      {/* ── Modals (rendered outside header to avoid stacking-context issues) ── */}
      <ExpenseFormModal
        open={addExpenseOpen}
        editing={null}
        groups={groups.data}
        onClose={() => setAddExpenseOpen(false)}
        onSubmit={handleAddExpense}
      />

      <ProfileModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </>
  );
};
