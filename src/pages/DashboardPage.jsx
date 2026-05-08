import { useMemo } from "react";
import { Select } from "../components/ui/Select";
import { StatCard } from "../components/ui/StatCard";
import { Skeleton } from "../components/ui/Skeleton";
import { ErrorState } from "../components/feedback/ErrorState";
import { SpendingLineChart, CategoryDoughnutChart, WeeklyBarChart } from "../components/charts/Charts";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../features/expenses/useExpenses";
import { useGroups } from "../features/groups/useGroups";
import { useBudgets } from "../features/budgets/useBudgets";
import { toCurrency } from "../utils/format";
import { Wallet, Users, Zap, TrendingUp, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const CATEGORY_EMOJI = {
  Food: "🍔",
  Travel: "✈️",
  Shopping: "🛍️",
  Utilities: "💡",
  Rent: "🏠",
  Entertainment: "🎬",
  Health: "🏥",
  Education: "📚",
  Other: "💸",
};

const getCategoryEmoji = (category) => CATEGORY_EMOJI[category] || "💸";

const getMonthlyTrend = (expenses) => {
  const buckets = new Map();
  expenses.forEach((expense) => {
    const key = expense.date?.slice(0, 7);
    if (!key) return;
    buckets.set(key, (buckets.get(key) || 0) + Number(expense.amount || 0));
  });

  return [...buckets.entries()]
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .slice(-6)
    .map(([month, value]) => ({ month, value }));
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export const DashboardPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const groups = useGroups(user.uid);
  const budgets = useBudgets(user.uid);

  // Derive all accessible group IDs once groups have loaded.
  // useMemo prevents unnecessary useExpenses re-fetches on unrelated renders.
  const groupIds = useMemo(
    () => groups.data.map((g) => g.id),
    [groups.data],
  );

  // Pass groupIds so the hook fetches own expenses + all shared group expenses.
  const expenses = useExpenses(user.uid, groupIds);

  const loading = expenses.loading || groups.loading || budgets.loading;
  const hasError = expenses.error || groups.error || budgets.error;

  const monthly = useMemo(() => getMonthlyTrend(expenses.data), [expenses.data]);

  const categoryChart = useMemo(() => {
    const map = new Map();
    expenses.data.forEach((row) => {
      map.set(row.category, (map.get(row.category) || 0) + Number(row.amount || 0));
    });
    return {
      labels: [...map.keys()],
      values: [...map.values()],
    };
  }, [expenses.data]);

  const weekly = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }).map((_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      const key = date.toISOString().slice(0, 10);
      const total = expenses.data
        .filter((e) => e.date === key)
        .reduce((sum, e) => sum + Number(e.amount || 0), 0);
      return {
        label: date.toLocaleDateString("en-US", { weekday: "short" }),
        value: total,
      };
    });
  }, [expenses.data]);

  const totalBudget = budgets.data.reduce((sum, row) => sum + Number(row.limit || 0), 0);
  const totalBudgetSpent = budgets.data.reduce((sum, row) => sum + Number(row.spent || 0), 0);

  if (hasError) {
    return (
      <ErrorState
        message={hasError}
        onRetry={() =>
          Promise.all([expenses.refresh(), groups.refresh(), budgets.refresh()])
        }
      />
    );
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-80 lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-80 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">
            Welcome back, {user?.displayName || "Member"}. Here's your financial snapshot.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/app/reports">
            <Button variant="secondary" className="font-bold">
              <TrendingUp className="h-4 w-4 mr-2" /> View Reports
            </Button>
          </Link>
        </div>
      </section>

      {/* KPI stat row */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Expenses"
          value={toCurrency(expenses.metrics.total)}
          hint={`${expenses.metrics.count} total transactions`}
          icon={Wallet}
          tone="primary"
        />
        <StatCard
          label="Monthly Spend"
          value={toCurrency(monthly.at(-1)?.value || 0)}
          hint="Current calendar month"
          trend={8.4}
          icon={Zap}
        />
        <StatCard
          label="Budget Headroom"
          value={`${Math.max(
            0,
            100 - Math.round((totalBudgetSpent / Math.max(totalBudget, 1)) * 100),
          )}%`}
          hint="Available to spend"
          tone="success"
          icon={TrendingUp}
        />
        <StatCard
          label="Active Groups"
          value={String(groups.data.length)}
          hint={`${expenses.metrics.recurring} auto-tracked bills`}
          icon={Users}
        />
      </section>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 surface p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold">Spending Trend</h2>
              <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">
                Cash flow · Last 6 months
              </p>
            </div>
            <Select
              className="w-32 h-9 text-xs"
              onChange={() =>
                toast.info("Coming soon", "Per-category chart filtering will be available in the next update.")
              }
            >
              <option>All categories</option>
            </Select>
          </div>
          <div className="h-[280px]">
            <SpendingLineChart
              labels={monthly.map((p) => p.month)}
              values={monthly.map((p) => p.value)}
            />
          </div>
        </div>

        <div className="surface p-6">
          <div className="mb-8">
            <h2 className="text-lg font-bold">Category Mix</h2>
            <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">
              Allocation · Current month
            </p>
          </div>
          <div className="h-[280px]">
            <CategoryDoughnutChart
              labels={categoryChart.labels}
              values={categoryChart.values}
            />
          </div>
        </div>
      </div>

      {/* Recent activity + weekly velocity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold">Recent Activity</h2>
              <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">
                Transactions · Latest 5
              </p>
            </div>
            <Link to="/app/expenses">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-[rgb(var(--primary))]">
                View All <ChevronRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-1">
            {expenses.data.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-[rgb(var(--bg-muted))] transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[rgb(var(--bg-muted))] group-hover:bg-[rgb(var(--bg-elevated))] flex items-center justify-center text-lg">
                    {getCategoryEmoji(item.category)}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-wider mt-0.5">
                      {item.category} · {item.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold font-mono">{toCurrency(item.amount)}</p>
                  <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-widest mt-0.5">
                    {item.paymentMethod || "CASH"}
                  </p>
                </div>
              </div>
            ))}
            {expenses.data.length === 0 && (
              <p className="py-8 text-center text-sm text-[rgb(var(--text-muted))]">
                No transactions yet
              </p>
            )}
          </div>
        </div>

        <div className="surface p-6">
          <div className="mb-8">
            <h2 className="text-lg font-bold">Weekly Velocity</h2>
            <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">
              Usage · Rolling 7 days
            </p>
          </div>
          <div className="h-[280px]">
            <WeeklyBarChart
              labels={weekly.map((item) => item.label)}
              values={weekly.map((item) => item.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
