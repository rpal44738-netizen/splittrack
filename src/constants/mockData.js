export const mockExpenses = [
  {
    id: "ex-1",
    title: "Whole Foods groceries",
    amount: 142.18,
    category: "Food",
    date: "2026-05-03",
    paymentMethod: "Card",
    notes: "Weekly groceries",
    groupId: "",
    recurring: false,
    userId: "demo-user",
  },
  {
    id: "ex-2",
    title: "Apartment rent",
    amount: 2150,
    category: "Rent",
    date: "2026-05-01",
    paymentMethod: "Bank",
    notes: "May rent",
    groupId: "grp-1",
    recurring: true,
    userId: "demo-user",
  },
  {
    id: "ex-3",
    title: "Airport ride",
    amount: 38.4,
    category: "Travel",
    date: "2026-04-30",
    paymentMethod: "Card",
    notes: "Lyft",
    groupId: "grp-2",
    recurring: false,
    userId: "demo-user",
  },
];

export const mockGroups = [
  {
    id: "grp-1",
    name: "Apt 4B",
    members: ["you@example.com", "maya@example.com", "jordan@example.com"],
    splitMethod: "equal",
    userId: "demo-user",
  },
  {
    id: "grp-2",
    name: "Lisbon Trip",
    members: ["you@example.com", "sam@example.com", "alex@example.com"],
    splitMethod: "percentage",
    userId: "demo-user",
  },
];

export const mockBudgets = [
  { id: "bud-1", category: "Food", limit: 800, spent: 624, month: "2026-05", userId: "demo-user" },
  { id: "bud-2", category: "Travel", limit: 1500, spent: 678, month: "2026-05", userId: "demo-user" },
  { id: "bud-3", category: "Shopping", limit: 400, spent: 421, month: "2026-05", userId: "demo-user" },
];

export const mockReports = [
  { id: "rep-1", name: "Monthly Summary - May 2026", createdAt: "2026-05-04", type: "PDF" },
  { id: "rep-2", name: "All Expenses - Q1 2026", createdAt: "2026-04-01", type: "Excel" },
];
