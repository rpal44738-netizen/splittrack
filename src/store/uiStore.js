import { create } from "zustand";

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem("splittrack.theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const useUiStore = create((set) => ({
  sidebarCollapsed: false,
  mobileNavOpen: false,
  theme: getInitialTheme(),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  setTheme: (theme) => {
    localStorage.setItem("splittrack.theme", theme);
    set({ theme });
  },
  toggleTheme: () =>
    set((state) => {
      const theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("splittrack.theme", theme);
      return { theme };
    }),
}));
