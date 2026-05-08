import { Outlet, Link } from "react-router-dom";
import { APP_NAME } from "../../constants/app";
import { ThemeToggle } from "../ui/ThemeToggle";
import { motion } from "framer-motion";

export const AuthLayout = () => (
  <div className="relative min-h-screen bg-[rgb(var(--bg))] flex overflow-hidden">
    {/* Left Side: Form */}
    <div className="flex-1 flex flex-col p-8 md:p-16 lg:max-w-2xl">
      <header className="flex items-center justify-between mb-12">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-[rgb(var(--primary))] flex items-center justify-center font-bold text-[rgb(var(--primary-contrast))] group-hover:rotate-6 transition-transform">
            S
          </div>
          <span className="font-bold text-xl tracking-tight">{APP_NAME}</span>
        </Link>
        <ThemeToggle />
      </header>
      
      <main className="flex-1 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <Outlet />
        </motion.div>
      </main>
      
      <footer className="mt-12 text-xs text-[rgb(var(--text-muted))] flex gap-4">
        <span>© 2026 {APP_NAME}</span>
        <a href="#" className="hover:text-[rgb(var(--text))]">Privacy</a>
        <a href="#" className="hover:text-[rgb(var(--text))]">Terms</a>
      </footer>
    </div>

    {/* Right Side: Decorative */}
    <aside className="hidden lg:flex flex-1 bg-[rgb(var(--bg-muted))] relative items-center justify-center p-16 overflow-hidden">
      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_20%_20%,rgba(var(--primary),0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(var(--primary),0.1),transparent_40%)]" />
      
      <div className="relative z-10 max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[rgb(var(--primary))]">─ A quiet financial habit</p>
            <h2 className="text-4xl font-bold leading-tight">
              Your money. Your friends. <br />
              <span className="text-[rgb(var(--text-muted))] text-3xl">One source of truth.</span>
            </h2>
            <p className="text-[rgb(var(--text-muted))] leading-relaxed">
              SplitTrack keeps personal expenses and group balances in the same place — so you stop opening four apps to answer one question.
            </p>
          </div>

          <div className="surface p-6 glass shadow-2xl">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[rgb(var(--text-muted))] mb-4">This week's snapshot</div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm">Spent</span>
                <span className="text-lg font-bold font-mono">₹11,356.40</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-sm">Owed to you</span>
                <span className="text-lg font-bold font-mono text-[rgb(var(--success))]">+₹2,248.60</span>
              </div>
              <div className="h-2 w-full bg-[rgb(var(--bg-muted))] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1, delay: 1 }}
                  className="h-full bg-[rgb(var(--primary))]"
                />
              </div>
              <p className="text-[10px] text-[rgb(var(--text-muted))]">68% of weekly budget utilized</p>
            </div>
          </div>
        </motion.div>
      </div>
    </aside>
  </div>
);

