import { useState, useEffect } from "react";
import { FileText, Filter, ChevronDown, ChevronRight, Clock, IndianRupee, AlertTriangle, CloudRain, Wind, Thermometer, Waves, WifiOff, HelpCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { disruptions } from "../data/mockData";
import StatusBadge from "../components/StatusBadge";

const typeIcons = {
  "Heavy Rain": CloudRain,
  "Severe Pollution": Wind,
  "Extreme Heat": Thermometer,
  "Flash Flood": Waves,
  "Local Strike": AlertTriangle,
  "Platform Outage": WifiOff,
};

function FraudScoreBar({ score }) {
  const color = score <= 40 ? "#00D4AA" : score <= 70 ? "#F59E0B" : "#EF4444";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 rounded-full bg-white/5">
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="text-xs font-heading font-bold" style={{ color }}>{score}</span>
    </div>
  );
}

export default function Claims() {
  const { claims } = useApp();
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);
  const [showTriggerInfo, setShowTriggerInfo] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const filteredClaims = filter === "all" ? claims : claims.filter((c) => c.status === filter);
  const paidCount = claims.filter((c) => c.status === "paid").length;
  const reviewCount = claims.filter((c) => c.status === "under_review").length;
  const rejectedCount = claims.filter((c) => c.status === "rejected").length;
  const totalReceived = claims.filter((c) => c.status === "paid").reduce((sum, c) => sum + c.cappedPayout, 0);
  const underReviewClaim = claims.find((c) => c.status === "under_review");

  if (loading) {
    return (
      <div className="page-transition px-4 py-6 max-w-5xl mx-auto">
        <div className="skeleton h-8 w-40 mb-6" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
        </div>
        {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl mb-3" />)}
      </div>
    );
  }

  return (
    <div className="page-transition px-4 py-6 max-w-5xl mx-auto pb-24">
      <h1 className="font-heading text-xl font-bold text-white mb-6">Claims History</h1>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="glass-card p-3">
          <div className="text-xs text-slate-400">Total Claims</div>
          <div className="font-heading text-xl font-bold text-white">{claims.length}</div>
        </div>
        <div className="glass-card p-3">
          <div className="text-xs text-slate-400">Paid</div>
          <div className="font-heading text-xl font-bold text-teal">{paidCount}</div>
        </div>
        <div className="glass-card p-3">
          <div className="text-xs text-slate-400">Under Review</div>
          <div className="font-heading text-xl font-bold text-amber">{reviewCount}</div>
        </div>
        <div className="glass-card p-3">
          <div className="text-xs text-slate-400">Total Received</div>
          <div className="font-heading text-xl font-bold text-white">₹{totalReceived.toLocaleString()}</div>
        </div>
      </div>

      {/* Active/Pending Claim */}
      {underReviewClaim && (
        <div className="glass-card p-5 mb-6" style={{ borderColor: "rgba(245,158,11,0.3)" }}>
          <div className="flex items-center gap-2 mb-3">
            <Clock size={16} className="text-amber" />
            <span className="font-heading font-semibold text-white text-sm">Pending Review</span>
            <StatusBadge status="under_review" />
          </div>
          <div className="text-sm text-slate-300 mb-2">
            {underReviewClaim.type} · {underReviewClaim.date} · {underReviewClaim.id}
          </div>
          <div className="text-xs text-amber/80 mb-2">
            ⚠ {underReviewClaim.reviewReason}
          </div>
          <div className="text-xs text-slate-400">Estimated resolution: 24-48 hrs</div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {[
          { key: "all", label: "All" },
          { key: "paid", label: "Paid" },
          { key: "under_review", label: "Under Review" },
          { key: "rejected", label: "Rejected" },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
              filter === f.key
                ? "bg-teal/15 text-teal border border-teal/30"
                : "bg-white/4 text-slate-400 border border-white/5 hover:bg-white/8"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Claims List */}
      <div className="flex flex-col gap-3 mb-6">
        {filteredClaims.map((claim) => {
          const Icon = typeIcons[claim.type] || AlertTriangle;
          const isExpanded = expandedId === claim.id;

          return (
            <div key={claim.id} className="glass-card overflow-hidden transition-all duration-300">
              {/* Claim Row */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : claim.id)}
                className="w-full p-4 flex items-center gap-3 text-left hover:bg-white/[0.02] transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-slate-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-white">{claim.id}</span>
                    <span className="text-xs text-slate-400">{claim.date}</span>
                    <StatusBadge status={claim.status} />
                  </div>
                  <div className="text-xs text-slate-400 mt-1 truncate">{claim.trigger}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-heading font-bold text-white">₹{claim.cappedPayout}</div>
                  <div className="text-xs text-slate-400">{claim.hoursAffected}hrs</div>
                </div>
                <ChevronDown size={16} className={`text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-4 pb-4 animate-fadeIn border-t border-white/5">
                  <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                    <div>
                      <span className="text-xs text-slate-400">Type</span>
                      <div className="text-white">{claim.type}</div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Zone</span>
                      <div className="text-white">{claim.zone}</div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Hourly Rate</span>
                      <div className="text-white">₹{claim.hourlyRate}</div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-400">Calculated</span>
                      <div className="text-white">₹{claim.calculatedPayout}</div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span className="text-xs text-slate-400">Fraud Score</span>
                    <FraudScoreBar score={claim.fraudScore} />
                  </div>

                  {claim.status === "paid" && (
                    <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-xs text-slate-400">Paid At</span>
                        <div className="text-white text-xs">{new Date(claim.paidAt).toLocaleString("en-IN")}</div>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400">UPI Ref</span>
                        <div className="text-white font-mono text-xs">{claim.upiRef}</div>
                      </div>
                    </div>
                  )}

                  {claim.status === "rejected" && (
                    <div className="mt-3 p-3 rounded-lg bg-coral/8 border border-coral/15 text-xs text-coral">
                      ❌ {claim.rejectionReason}
                    </div>
                  )}

                  {claim.status === "under_review" && (
                    <div className="mt-3 p-3 rounded-lg bg-amber/8 border border-amber/15 text-xs text-amber">
                      ⚠ {claim.reviewReason}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Parametric Trigger Education */}
      <div className="glass-card overflow-hidden">
        <button
          onClick={() => setShowTriggerInfo(!showTriggerInfo)}
          className="w-full p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
        >
          <div className="flex items-center gap-2">
            <HelpCircle size={16} className="text-blue" />
            <span className="font-heading font-semibold text-white text-sm">How are claims triggered?</span>
          </div>
          <ChevronRight size={16} className={`text-slate-400 transition-transform ${showTriggerInfo ? "rotate-90" : ""}`} />
        </button>
        {showTriggerInfo && (
          <div className="px-4 pb-4 animate-fadeIn border-t border-white/5">
            <div className="flex flex-col gap-3 mt-3">
              {disruptions.map((d, i) => {
                const Icon = typeIcons[d.type] || AlertTriangle;
                return (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02]">
                    <Icon size={16} className="text-slate-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-white">{d.type}</div>
                      <div className="text-xs text-slate-400 mt-0.5">Threshold: {d.threshold}</div>
                      <div className="text-xs text-slate-500">Source: {d.source}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
