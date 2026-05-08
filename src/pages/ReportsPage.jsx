import { useMemo } from "react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { DataTable } from "../components/tables/DataTable";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../features/expenses/useExpenses";
import { useReports } from "../features/reports/useReports";
import { useToast } from "../context/ToastContext";

const download = (name, content, type = "text/csv") => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
};

const toCsv = (rows) => {
  const headers = ["title", "amount", "category", "date", "paymentMethod", "groupId", "recurring", "notes"];
  const lines = rows.map((row) => headers.map((h) => JSON.stringify(row[h] ?? "")).join(","));
  return [headers.join(","), ...lines].join("\n");
};

export const ReportsPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const expenses = useExpenses(user.uid);
  const reports = useReports(user.uid);

  const monthlySummary = useMemo(() => {
    const map = new Map();
    expenses.data.forEach((row) => {
      const month = row.date?.slice(0, 7) || "unknown";
      map.set(month, (map.get(month) || 0) + Number(row.amount || 0));
    });
    return [...map.entries()].map(([month, total]) => ({ month, total }));
  }, [expenses.data]);

  const columns = [
    { key: "name", header: "Report" },
    { key: "type", header: "Type" },
    { key: "createdAt", header: "Created" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Reports</h1>
          <p className="mt-1 text-sm text-slate-500">Generate shareable monthly summaries and export operations data.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              if (expenses.data.length === 0) {
                toast.warning("Nothing to export", "Add some expenses first.");
                return;
              }
              download(`splittrack-expenses-${new Date().toISOString().slice(0, 10)}.csv`, toCsv(expenses.data), "text/csv;charset=utf-8");
              toast.success("CSV exported", `${expenses.data.length} transactions downloaded.`);
            }}
          >
            Export Excel (CSV)
          </Button>
          <Button
            onClick={async () => {
              if (expenses.data.length === 0) {
                toast.warning("Nothing to export", "Add some expenses first.");
                return;
              }
              await reports.create({
                name: `Monthly Summary - ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
                type: "PDF",
                createdAt: new Date().toISOString().slice(0, 10),
              });
              toast.info("PDF report saved", "Opening print dialog…");
              setTimeout(() => window.print(), 400);
            }}
          >
            Export PDF
          </Button>
        </div>
      </div>

      <Card>
        <h2 className="text-sm font-semibold">Monthly summary</h2>
        <div className="mt-3 space-y-2">
          {monthlySummary.map((row) => (
            <div key={row.month} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">
              <span>{row.month}</span>
              <span className="font-semibold">${row.total.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </Card>

      <DataTable columns={columns} rows={reports.data} rowKey="id" />
    </div>
  );
};
