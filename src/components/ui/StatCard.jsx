import { motion } from "framer-motion";

export const StatCard = ({ label, value, hint, icon: Icon, trend, tone = "neutral" }) => {
  const tones = {
    neutral: "text-[rgb(var(--text))]",
    success: "text-[rgb(var(--success))]",
    danger: "text-[rgb(var(--danger))]",
    primary: "text-[rgb(var(--primary))]",
  };

  return (
    <div className="surface p-6 relative overflow-hidden group">
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[rgb(var(--text-muted))] mb-2">{label}</p>
          <p className={`text-2xl font-bold font-mono ${tones[tone]}`}>{value}</p>
          {hint && (
            <div className="flex items-center gap-2 mt-2">
               {trend && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${trend > 0 ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                     {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                  </span>
               )}
               <p className="text-xs text-[rgb(var(--text-muted))]">{hint}</p>
            </div>
          )}
        </div>
        {Icon && (
          <div className="h-10 w-10 rounded-xl bg-[rgb(var(--bg-muted))] flex items-center justify-center text-[rgb(var(--text-muted))] group-hover:scale-110 group-hover:bg-[rgb(var(--primary-soft))] group-hover:text-[rgb(var(--primary))] transition-all">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      
      {/* Background Accent */}
      <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-[rgb(var(--primary))] opacity-0 group-hover:opacity-[0.03] blur-2xl transition-opacity" />
    </div>
  );
};

