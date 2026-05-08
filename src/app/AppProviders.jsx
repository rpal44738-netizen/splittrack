import { useEffect } from "react";
import { AuthProvider } from "../context/AuthContext";
import { ToastProvider } from "../context/ToastContext";
import { useUiStore } from "../store/uiStore";

const ThemeSync = ({ children }) => {
  const theme = useUiStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    root.setAttribute("data-theme", theme);
  }, [theme]);

  return children;
};

export const AppProviders = ({ children }) => (
  <AuthProvider>
    <ToastProvider>
      <ThemeSync>{children}</ThemeSync>
    </ToastProvider>
  </AuthProvider>
);
