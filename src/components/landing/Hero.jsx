import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "../ui/Button";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-2 rounded-full bg-[rgb(var(--accent-soft))] px-4 py-1.5 text-sm font-medium text-[rgb(var(--primary))] ring-1 ring-inset ring-[rgb(var(--accent-glow))]"
          >
            <Sparkles className="h-4 w-4" />
            <span>New · Auto-detect recurring expenses</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-4xl text-5xl font-bold tracking-tight text-[rgb(var(--text))] sm:text-7xl lg:text-8xl"
          >
            Track every dollar. <br />
            <span className="text-[rgb(var(--text-muted))]">Split every bill.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-[rgb(var(--text-muted))]"
          >
            SplitTrack is a personal and group expense tracker for people who care about their money — and the people they share it with. Without the spreadsheets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/auth/register">
              <Button size="lg" className="btn-premium h-14 px-8 text-lg">
                Start Tracking <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg">
              <Play className="mr-2 h-5 w-5" /> Watch Demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex items-center gap-6 text-sm text-[rgb(var(--text-muted))]"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[rgb(var(--success))]" />
              No credit card
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[rgb(var(--success))]" />
              Free tier forever
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[rgb(var(--success))]" />
              Cloud sync
            </div>
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 relative mx-auto max-w-6xl"
        >
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[#141311] p-2 shadow-2xl">
            <div className="flex items-center gap-1.5 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-[#3a3a3a]" />
              <div className="h-3 w-3 rounded-full bg-[#3a3a3a]" />
              <div className="h-3 w-3 rounded-full bg-[#3a3a3a]" />
              <div className="ml-auto text-[10px] font-mono text-slate-500">splittrack.app/dashboard</div>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[rgb(var(--bg))] relative">
               {/* Minimal Dashboard Mockup Content */}
               <div className="p-8 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                     <div className="space-y-1">
                        <p className="text-xs font-mono uppercase tracking-wider text-[rgb(var(--text-muted))]">May 2026</p>
                        <h3 className="text-2xl font-bold">Good afternoon, Ellis.</h3>
                     </div>
                     <div className="h-10 w-10 rounded-full bg-[rgb(var(--primary))] flex items-center justify-center font-bold text-[rgb(var(--primary-contrast))]">E</div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-4 mb-8">
                     {[
                        { label: 'Expenses', value: '₹14,304', change: '+4.3%', trend: 'up' },
                        { label: 'Savings', value: '22%', change: '+2pp', trend: 'up' },
                        { label: 'Budget left', value: '₹1,196', change: '-12%', trend: 'down' },
                        { label: 'Groups', value: '4', change: '3 open', trend: 'neutral' }
                     ].map((stat, i) => (
                        <div key={i} className="surface p-4">
                           <p className="text-xs text-[rgb(var(--text-muted))]">{stat.label}</p>
                           <p className="text-lg font-bold mt-1">{stat.value}</p>
                           <p className={`text-[10px] mt-1 font-mono ${stat.trend === 'up' ? 'text-[rgb(var(--success))]' : stat.trend === 'down' ? 'text-[rgb(var(--danger))]' : 'text-[rgb(var(--text-muted))]'}`}>
                              {stat.change}
                           </p>
                        </div>
                     ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 flex-1 overflow-hidden">
                     <div className="col-span-2 surface p-4 flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                           <p className="text-sm font-semibold">Spending vs budget</p>
                           <div className="flex gap-2">
                              <div className="h-2 w-2 rounded-full bg-[rgb(var(--primary))]" />
                              <div className="h-2 w-2 rounded-full bg-slate-300" />
                           </div>
                        </div>
                        <div className="flex-1 bg-[rgb(var(--bg-muted))] rounded-lg relative overflow-hidden">
                           {/* Simplified Chart Line */}
                           <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                              <path d="M0 80 Q 100 20, 200 60 T 400 40 T 600 90" fill="none" stroke="rgb(var(--primary))" strokeWidth="3" />
                              <path d="M0 80 Q 100 20, 200 60 T 400 40 T 600 90 L 600 150 L 0 150 Z" fill="url(#gradient)" opacity="0.1" />
                              <defs>
                                 <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="rgb(var(--primary))" />
                                    <stop offset="100%" stopColor="transparent" />
                                 </linearGradient>
                              </defs>
                           </svg>
                        </div>
                     </div>
                     <div className="surface p-4">
                        <p className="text-sm font-semibold mb-4">Recent Transactions</p>
                        <div className="space-y-3">
                           {[
                              { label: 'Starbucks', amount: '-₹350', time: '2m ago' },
                              { label: 'Uber', amount: '-₹1,200', time: '1h ago' },
                              { label: 'Netflix', amount: '-₹499', time: 'Yesterday' }
                           ].map((t, i) => (
                              <div key={i} className="flex items-center justify-between">
                                 <div>
                                    <p className="text-xs font-medium">{t.label}</p>
                                    <p className="text-[10px] text-[rgb(var(--text-muted))]">{t.time}</p>
                                 </div>
                                 <p className="text-xs font-mono font-bold text-[rgb(var(--danger))]">{t.amount}</p>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Decorative Glows */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[rgb(var(--primary))] opacity-10 blur-[100px]" />
          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[rgb(var(--primary))] opacity-10 blur-[100px]" />
        </motion.div>
      </div>
    </section>
  );
};
