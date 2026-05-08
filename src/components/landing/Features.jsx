import { motion } from "framer-motion";
import { 
  BarChart3, 
  Users, 
  Bell, 
  ShieldCheck, 
  Split, 
  Repeat, 
  Wallet, 
  Zap, 
  Globe, 
  RefreshCcw 
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Smart Tracking",
    description: "Add expenses in two taps. Auto-categorize from merchant names with AI precision."
  },
  {
    icon: Split,
    title: "Group Splitting",
    description: "Equal, percentage, or exact splits. Anyone can join — no account required."
  },
  {
    icon: Bell,
    title: "Budget Alerts",
    description: "Set monthly limits per category. Get notified at 90% via push or email."
  },
  {
    icon: Repeat,
    title: "Recurring Detection",
    description: "Automatically identify and track subscriptions you might have forgotten."
  },
  {
    icon: ShieldCheck,
    title: "Cloud Sync",
    description: "Bank-grade encryption for all your data, synced across all your devices."
  },
  {
    icon: Wallet,
    title: "Shared Wallets",
    description: "Manage common pools of money for roommates, trips, or projects."
  },
  {
    icon: Zap,
    title: "AI Insights",
    description: "Get personalized spending trends and optimization suggestions every Sunday."
  },
  {
    icon: Globe,
    title: "Multi-Currency",
    description: "Split expenses in any currency with automatic historical FX rate conversion."
  },
  {
    icon: RefreshCcw,
    title: "Instant Settlements",
    description: "Settle debts with one tap via integrated payment links (Venmo, PayPal)."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-[rgb(var(--bg-muted))/0.5]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[rgb(var(--primary))] mb-4">Features</h2>
          <h3 className="text-4xl font-bold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
            Everything you need. <br />
            <span className="text-[rgb(var(--text-muted))]">Nothing you don't.</span>
          </h3>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={item}
              className="surface group relative overflow-hidden p-8 hover:shadow-xl hover:shadow-[rgb(var(--primary))/0.05] transition-all"
            >
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[rgb(var(--accent-soft))] text-[rgb(var(--primary))] group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-[rgb(var(--text))]">{f.title}</h4>
                <p className="text-[rgb(var(--text-muted))] leading-relaxed">
                  {f.description}
                </p>
              </div>
              
              {/* Subtle Gradient Glow */}
              <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-[rgb(var(--primary))] opacity-0 group-hover:opacity-10 blur-2xl transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
