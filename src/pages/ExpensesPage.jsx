import { useMemo, useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Badge } from "../components/ui/Badge";
import { DataTable } from "../components/tables/DataTable";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { Skeleton } from "../components/ui/Skeleton";
import { useAuth } from "../context/AuthContext";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { CATEGORY_OPTIONS } from "../constants/app";
import { toCurrency } from "../utils/format";
import { useExpenses } from "../features/expenses/useExpenses";
import { useGroups } from "../features/groups/useGroups";
import { ExpenseFormModal } from "../features/expenses/ExpenseFormModal";
import { Search, Filter, Plus, Download, Trash2, Edit2, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../context/ToastContext";

const pageSize = 8;

export const ExpensesPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const expenses = useExpenses(user.uid);
  const groups = useGroups(user.uid);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date_desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const debouncedQuery = useDebouncedValue(query, 300);

  const filtered = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    let result = expenses.data.filter((row) => {
      const matchesQuery = !q || row.title.toLowerCase().includes(q) || row.notes?.toLowerCase().includes(q);
      const matchesCategory = category === "all" || row.category === category;
      return matchesQuery && matchesCategory;
    });

    result = result.sort((a, b) => {
      if (sortBy === "amount_desc") return b.amount - a.amount;
      if (sortBy === "amount_asc") return a.amount - b.amount;
      if (sortBy === "date_asc") return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });

    return result;
  }, [expenses.data, debouncedQuery, category, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const exportCsv = () => {
    if (expenses.data.length === 0) {
      toast.warning("Nothing to export", "Add some expenses first.");
      return;
    }
    const headers = ["title", "amount", "category", "date", "paymentMethod", "notes", "recurring"];
    const rows = filtered.map((row) =>
      headers.map((h) => JSON.stringify(row[h] ?? "")).join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `splittrack-expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Export complete", `${filtered.length} transaction${filtered.length !== 1 ? "s" : ""} saved as CSV.`);
  };

  const createOrUpdate = async (payload) => {
    if (editing) {
      await expenses.update(editing.id, payload);
      setEditing(null);
      toast.success("Expense updated", `"${payload.title}" has been saved.`);
      return;
    }
    await expenses.create(payload);
    toast.success("Expense added", `"${payload.title}" was recorded.`);
  };

  const handleRemove = async (row) => {
    await expenses.remove(row.id);
    toast.info("Expense removed", `"${row.title}" has been deleted.`);
  };

  const columns = [
    {
      key: "title",
      header: "Expense",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[rgb(var(--bg-muted))] flex items-center justify-center text-lg">
             {CATEGORY_OPTIONS.find(c => c === row.category) ? "💸" : "📝"}
          </div>
          <div>
            <p className="font-bold text-sm">{row.title}</p>
            <div className="flex items-center gap-2 mt-0.5">
               <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-wider flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {row.date}
               </p>
               {row.notes && <span className="text-[rgb(var(--border))]">·</span>}
               <p className="text-[10px] text-[rgb(var(--text-muted))] truncate max-w-[150px]">{row.notes}</p>
            </div>
          </div>
        </div>
      ),
    },
    { 
       key: "category", 
       header: "Category",
       render: (row) => (
          <Badge tone="neutral" className="bg-[rgb(var(--bg-muted))] text-[rgb(var(--text))] border-none">
             {row.category}
          </Badge>
       )
    },
    {
      key: "groupId",
      header: "Group",
      render: (row) => (
         <span className="text-sm font-medium">
            {groups.data.find((group) => group.id === row.groupId)?.name || "Personal"}
         </span>
      )
    },
    {
      key: "amount",
      header: "Amount",
      render: (row) => (
         <div className="text-right">
            <span className="font-mono font-bold text-[rgb(var(--text))]">{toCurrency(row.amount)}</span>
            <p className="text-[10px] text-[rgb(var(--text-muted))] uppercase tracking-widest mt-0.5">{row.paymentMethod || "CASH"}</p>
         </div>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex justify-end gap-1">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => { setEditing(row); setOpen(true); }}>
            <Edit2 className="h-3.5 w-3.5" />
          </Button>
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10" onClick={() => handleRemove(row)}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  if (expenses.error) {
    return <ErrorState message={expenses.error} onRetry={expenses.refresh} />;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="mt-1 text-sm text-[rgb(var(--text-muted))]">Manage your personal and group transactions.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="secondary" size="md" className="font-semibold" onClick={exportCsv}>
              <Download className="h-4 w-4 mr-2" /> Export
           </Button>
           <Button size="md" className="btn-premium font-bold" onClick={() => { setEditing(null); setOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" /> Add Expense
           </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12 items-center">
        <div className="md:col-span-5 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[rgb(var(--text-muted))]" />
          <Input 
            value={query} 
            onChange={(e) => { setQuery(e.target.value); setCurrentPage(1); }} 
            placeholder="Search transactions..." 
            className="pl-10 h-11"
          />
        </div>
        
        <div className="md:col-span-3">
          <Select value={category} onChange={(e) => { setCategory(e.target.value); setCurrentPage(1); }} className="h-11">
            <option value="all">All Categories</option>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </Select>
        </div>
        
        <div className="md:col-span-3">
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="h-11">
            <option value="date_desc">Newest first</option>
            <option value="date_asc">Oldest first</option>
            <option value="amount_desc">Highest amount</option>
            <option value="amount_asc">Lowest amount</option>
          </Select>
        </div>

        <div className="md:col-span-1 flex justify-end">
           <div className="h-11 w-11 surface flex items-center justify-center text-[rgb(var(--text-muted))]">
              <Filter className="h-4 w-4" />
           </div>
        </div>
      </div>

      {expenses.loading ? (
        <div className="space-y-4">
           {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No expenses found"
          description="Try a different filter combination or create your first expense."
          actionLabel="Create expense"
          onAction={() => setOpen(true)}
        />
      ) : (
        <div className="space-y-6">
          <div className="surface overflow-hidden">
             <DataTable columns={columns} rows={pageRows} rowKey="id" />
          </div>
          
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono text-[rgb(var(--text-muted))] uppercase tracking-widest">
               Showing {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" className="h-9 px-4 font-semibold" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>
                Previous
              </Button>
              <Button variant="secondary" size="sm" className="h-9 px-4 font-semibold" disabled={currentPage === pageCount} onClick={() => setCurrentPage((p) => p + 1)}>
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      <ExpenseFormModal
        open={open}
        editing={editing}
        groups={groups.data}
        onClose={() => { setOpen(false); setEditing(null); }}
        onSubmit={createOrUpdate}
      />
    </div>
  );
};

