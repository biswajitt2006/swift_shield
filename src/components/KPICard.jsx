export default function KPICard({ icon: Icon, label, value, sub, color = "#00D4AA", delay = 0 }) {
  return (
    <div
      className="glass-card glass-card-hover p-4 flex flex-col gap-2 animate-fadeInUp"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{label}</span>
        {Icon && (
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `${color}18` }}
          >
            <Icon size={16} style={{ color }} />
          </div>
        )}
      </div>
      <span className="font-heading text-2xl font-bold text-white">{value}</span>
      {sub && <span className="text-xs text-slate-400">{sub}</span>}
    </div>
  );
}
