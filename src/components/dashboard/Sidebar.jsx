import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  Users,
  Wallet,
  BarChart3,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { APP_NAME } from "../../constants/app";
import { useUiStore } from "../../store/uiStore";
import { Button } from "../ui/Button";
import { cn } from "../../utils/format";

const navItems = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/expenses", label: "Expenses", icon: Receipt },
  { to: "/app/groups", label: "Groups", icon: Users },
  { to: "/app/budgets", label: "Budgets", icon: Wallet },
  { to: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/app/reports", label: "Reports", icon: FileText },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

export const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useUiStore();

  return (
    <aside 
      className={cn(
        "hidden lg:flex flex-col border-r border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] transition-all duration-300 relative",
        sidebarCollapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex h-16 items-center px-6 border-b border-[rgb(var(--border))]">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-[rgb(var(--primary))] flex items-center justify-center font-bold text-[rgb(var(--primary-contrast))] shrink-0">
            S
          </div>
          {!sidebarCollapsed && <span className="font-bold text-xl tracking-tight">{APP_NAME}</span>}
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                isActive
                  ? "bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))] shadow-[0_0_15px_rgba(var(--primary),0.2)]"
                  : "text-[rgb(var(--text-muted))] hover:bg-[rgb(var(--bg-muted))] hover:text-[rgb(var(--text))]"
              )
            }
          >
            <item.icon className={cn("h-5 w-5 shrink-0 transition-transform group-hover:scale-110")} />
            {!sidebarCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[rgb(var(--border))]">
         <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center gap-2 text-[rgb(var(--text-muted))]"
         >
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <><ChevronLeft className="h-4 w-4" /> Collapse</>}
         </Button>
      </div>
    </aside>
  );
};
