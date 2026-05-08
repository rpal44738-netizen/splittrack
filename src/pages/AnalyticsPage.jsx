import { useMemo } from "react";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/feedback/EmptyState";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../features/expenses/useExpenses";
import { SpendingLineChart, CategoryDoughnutChart, WeeklyBarChart } from "../components/charts/Charts";
import { TrendingUp, PieChart, Calendar, Download } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/Button";
import { useToast } from "../context/ToastContext";

export const AnalyticsPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const expenses = useExpenses(user.uid);

  const categoryMap = useMemo(() => {
    const map = new Map();
    expenses.data.forEach((row) => {
      map.set(row.category, (map.get(row.category) || 0) + Number(row.amount || 0));
    });
    return map;
  }, [expenses.data]);

  const monthlyMap = useMemo(() => {
    const map = new Map();
    expenses.data.forEach((row) => {
      const key = row.date?.slice(0, 7);
      if (!key) return;
      map.set(key, (map.get(key) || 0) + Number(row.amount || 0));
    });
    return [...map.entries()].sort(([a], [b]) => (a > b ? 1 : -1));
  }, [expenses.data]);

  const weeklyMap = useMemo(() => {
    const map = new Map();
    expenses.data.forEach((row) => {
      const day = new Date(row.date).toLocaleDateString("en-US", { weekday: "short" });
      map.set(day, (map.get(day) || 0) + Number(row.amount || 0));
    });
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((day) => ({ day, value: map.get(day) || 0 }));
  }, [expenses.data]);

  if (expenses.data.length === 0) {
    return <EmptyState title="Not enough data yet" description="Add expenses to unlock analytics insights." />;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">Deep dive into your spending habits and trends.</p>
        </div>
        <Button
          variant="secondary"
          className="font-bold"
          onClick={() => {
            if (expenses.data.length === 0) {
              toast.warning("Nothing to export", "Add some expenses first.");
              return;
            }
            const headers = ["title", "amount", "category", "date", "paymentMethod", "notes"];
            const rows = expenses.data.map((row) =>
              headers.map((h) => JSON.stringify(row[h] ?? "")).join(","),
            );
            const csv = [headers.join(","), ...rows].join("\n");
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `splittrack-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
            link.click();
            URL.revokeObjectURL(url);
            toast.success("Report downloaded", `${expenses.data.length} transactions exported as CSV.`);
          }}
        >
          <Download className="h-4 w-4 mr-2" /> Download Report
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 surface p-6">
          <div className="flex items-center justify-between mb-8">
             <div>
                <h2 className="text-lg font-bold flex items-center gap-2">
                   <TrendingUp className="h-5 w-5 text-[rgb(var(--primary))]" /> Monthly Comparison
                </h2>
                <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">Cash flow · Rolling 12 months</p>
             </div>
          </div>
          <div className="h-[300px]">
             <SpendingLineChart labels={monthlyMap.map(([month]) => month)} values={monthlyMap.map(([, value]) => value)} />
          </div>
        </div>
        
        <div className="surface p-6">
          <div className="mb-8">
            <h2 className="text-lg font-bold flex items-center gap-2">
               <PieChart className="h-5 w-5 text-[rgb(var(--primary))]" /> Top Categories
            </h2>
            <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">Allocation · All time</p>
          </div>
          <div className="h-[300px]">
            <CategoryDoughnutChart labels={[...categoryMap.keys()]} values={[...categoryMap.values()]} />
          </div>
        </div>
      </div>

      <div className="surface p-6">
        <div className="mb-8">
           <h2 className="text-lg font-bold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[rgb(var(--primary))]" /> Weekly Spend Profile
           </h2>
           <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-widest mt-1">Usage distribution · Rolling 7 days</p>
        </div>
        <div className="h-[300px]">
          <WeeklyBarChart labels={weeklyMap.map((item) => item.day)} values={weeklyMap.map((item) => item.value)} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
         {[
            { label: "Busiest Day", value: weeklyMap.sort((a, b) => b.value - a.value)[0]?.day, desc: "Most of your spending happens on this day." },
            { label: "Top Category", value: [...categoryMap.entries()].sort((a, b) => b[1] - a[1])[0]?.[0], desc: "This is where most of your money goes." },
            { label: "Avg Expense", value: "₹" + Math.round(expenses.metrics.total / expenses.metrics.count), desc: "Your typical transaction size." }
         ].map((insight, i) => (
            <div key={i} className="surface p-6 border-l-4 border-[rgb(var(--primary))]">
               <p className="text-[10px] font-mono uppercase tracking-widest text-[rgb(var(--text-muted))] mb-1">{insight.label}</p>
               <p className="text-2xl font-bold mb-2">{insight.value}</p>
               <p className="text-xs text-[rgb(var(--text-muted))] leading-relaxed">{insight.desc}</p>
            </div>
         ))}
      </div>
    </div>
  );
};

