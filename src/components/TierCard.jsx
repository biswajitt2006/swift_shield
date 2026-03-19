import { Check, X, Star } from "lucide-react";

export default function TierCard({ tier, isSelected, isCurrent, onSelect }) {
  const isPopular = tier.popular;

  return (
    <div
      onClick={() => onSelect?.(tier.id)}
      className={`relative glass-card p-5 cursor-pointer transition-all duration-300 flex flex-col ${
        isSelected
          ? "border-teal glow-teal"
          : "hover:border-white/20"
      }`}
      style={{
        borderColor: isSelected ? "#00D4AA" : undefined,
      }}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-teal to-teal-dark text-navy-dark text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <Star size={10} /> RECOMMENDED
        </div>
      )}
      {isCurrent && (
        <div className="absolute -top-3 right-4 bg-blue/20 text-blue text-[10px] font-bold px-3 py-1 rounded-full border border-blue/30">
          CURRENT PLAN
        </div>
      )}

      <h3 className="font-heading text-xl font-bold text-white mt-1">{tier.name}</h3>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="font-heading text-3xl font-bold text-white">₹{tier.weeklyPremium}</span>
        <span className="text-slate-400 text-sm">/week</span>
      </div>
      <div className="text-xs text-slate-400 mt-1">Up to ₹{tier.coverageCap.toLocaleString()} coverage</div>

      <div className="mt-4 flex flex-col gap-2 flex-1">
        {tier.features.map((feat, i) => (
          <div key={i} className="flex items-start gap-2 text-sm">
            <Check size={14} className="text-teal mt-0.5 shrink-0" />
            <span className="text-slate-300">{feat}</span>
          </div>
        ))}
        {tier.notIncluded.map((feat, i) => (
          <div key={i} className="flex items-start gap-2 text-sm">
            <X size={14} className="text-slate-600 mt-0.5 shrink-0" />
            <span className="text-slate-600">{feat}</span>
          </div>
        ))}
      </div>

      <button
        className={`mt-4 w-full py-2.5 rounded-xl font-heading font-semibold text-sm transition-all ${
          isSelected
            ? "bg-gradient-to-r from-teal to-teal-dark text-navy-dark"
            : "bg-white/6 text-slate-300 border border-white/10 hover:bg-white/10"
        }`}
      >
        {isCurrent ? "Current Plan" : isSelected ? "Selected" : "Select Plan"}
      </button>
    </div>
  );
}
