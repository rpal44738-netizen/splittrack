import { Outlet } from "react-router-dom";
import { Sidebar } from "../dashboard/Sidebar";
import { Topbar } from "../dashboard/Topbar";
import { 
  LayoutDashboard, 
  Receipt, 
  Users, 
  Wallet, 
  BarChart3 
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "../../utils/format";

const mobileNavItems = [
  { to: "/app/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/app/expenses", label: "Expenses", icon: Receipt },
  { to: "/app/groups", label: "Groups", icon: Users },
  { to: "/app/budgets", label: "Budgets", icon: Wallet },
  { to: "/app/analytics", label: "Insights", icon: BarChart3 },
];

const MobileNav = () => (
  <nav className="fixed inset-x-0 bottom-0 z-40 lg:hidden border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] px-2 py-1 pb-safe backdrop-blur-lg">
    <ul className="flex justify-around items-center">
      {mobileNavItems.map((item) => (
        <li key={item.to} className="flex-1">
          <NavLink
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center py-2 gap-1 transition-all",
                isActive 
                  ? "text-[rgb(var(--primary))]" 
                  : "text-[rgb(var(--text-muted))]"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))] flex flex-col lg:flex-row overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 lg:pb-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      <MobileNav />
    </div>
  );
};

