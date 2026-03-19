import { useState, useEffect } from "react";
import { Shield, ArrowUpRight, Info, Calendar, RefreshCw, FileText } from "lucide-react";
import { mockTiers, mockPolicyHistory } from "../data/mockData";
import { useApp } from "../context/AppContext";
import StatusBadge from "../components/StatusBadge";
import TierCard from "../components/TierCard";

export default function Policy() {
  const { policy, updatePolicy, toggleAutoRenew, addToast } = useApp();
  const [loading, setLoading] = useState(true);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedUpgrade, setSelectedUpgrade] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const handleUpgradeConfirm = () => {
    const tier = mockTiers.find((t) => t.id === selectedUpgrade);
    if (tier) {
      updatePolicy({ tier: tier.name, weeklyPremium: tier.weeklyPremium, coverageCap: tier.coverageCap });
      addToast(`Plan upgraded to ${tier.name} starting next week`, "success");
    }
    setShowUpgradeModal(false);
    setSelectedUpgrade(null);
  };

  if (loading) {
    return (
      <div className="page-transition px-4 py-6 max-w-5xl mx-auto">
        <div className="skeleton h-8 w-40 mb-6" />
        <div className="skeleton h-48 w-full mb-4 rounded-xl" />
        <div className="skeleton h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="page-transition px-4 py-6 max-w-5xl mx-auto pb-24">
      <h1 className="font-heading text-xl font-bold text-white mb-6">Policy Management</h1>

      {/* Current Policy Card */}
      <div className="glass-card p-5 mb-6 glow-teal" style={{ borderColor: "rgba(0,212,170,0.2)" }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center">
              <Shield size={20} className="text-teal" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Policy ID</div>
              <div className="font-heading font-bold text-white">{policy.id}</div>
            </div>
          </div>
          <StatusBadge status={policy.status} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          <div>
            <div className="text-xs text-slate-400">Tier</div>
            <div className="font-heading font-semibold text-white">{policy.tier}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Premium</div>
            <div className="font-heading font-semibold text-white">₹{policy.weeklyPremium}/wk</div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Coverage Cap</div>
            <div className="font-heading font-semibold text-white">₹{policy.coverageCap.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Period</div>
            <div className="font-heading font-semibold text-white text-sm">Mar 17–23</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Week 3 of 4</span>
            <span>75%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5">
            <div className="h-full rounded-full bg-gradient-to-r from-teal to-teal-dark transition-all" style={{ width: "75%" }} />
          </div>
        </div>

        {/* Auto-Renew Toggle */}
        <div className="flex items-center justify-between py-3 border-t border-white/5">
          <div className="flex items-center gap-2">
            <RefreshCw size={14} className="text-slate-400" />
            <span className="text-sm text-slate-300">Auto-Renew</span>
          </div>
          <button
            onClick={() => {
              toggleAutoRenew();
              addToast(policy.autoRenew ? "Auto-renew disabled" : "Auto-renew enabled", "info");
            }}
            className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
              policy.autoRenew ? "bg-teal" : "bg-white/10"
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                policy.autoRenew ? "translate-x-5.5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        <div className="flex gap-2 mt-3">
          <button onClick={() => setShowUpgradeModal(true)} className="btn-primary flex-1 text-sm py-2.5 flex items-center justify-center gap-1">
            <ArrowUpRight size={14} /> Upgrade Plan
          </button>
          <button className="btn-secondary flex-1 text-sm py-2.5 flex items-center justify-center gap-1">
            <FileText size={14} /> View Document
          </button>
        </div>
      </div>

      {/* Dynamic Premium Explainer */}
      <div className="glass-card p-5 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Info size={16} className="text-blue" />
          <h2 className="font-heading text-lg font-semibold text-white">How your premium is calculated</h2>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { label: "Base Rate", value: "₹59", factor: null },
            { label: "Zone Risk Multiplier", value: "1.15×", factor: "Monsoon season" },
            { label: "Season Factor", value: "1.2×", factor: "July — Peak Monsoon" },
            { label: "Rider History Factor", value: "0.98×", factor: "Low claim frequency" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div>
                <div className="text-sm text-white">{item.label}</div>
                {item.factor && <div className="text-xs text-slate-400">{item.factor}</div>}
              </div>
              <span className="font-heading font-bold text-teal">{item.value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 border-t border-teal/20">
            <span className="text-sm font-semibold text-white">Final Premium</span>
            <span className="font-heading text-xl font-bold text-teal">₹{policy.weeklyPremium}</span>
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-blue/8 border border-blue/15 text-xs text-slate-300">
          💡 Your zone had 4 rain events in the last 30 days (+15% risk)
        </div>
      </div>

      {/* Policy History */}
      <div className="glass-card p-5">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Policy History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase">
                <th className="text-left py-2 pr-4">Week</th>
                <th className="text-left py-2 pr-4">Tier</th>
                <th className="text-right py-2 pr-4">Premium</th>
                <th className="text-right py-2 pr-4">Claims</th>
                <th className="text-right py-2 pr-4">Payout</th>
                <th className="text-right py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockPolicyHistory.map((row, i) => (
                <tr key={i} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 pr-4 text-white">{row.week}</td>
                  <td className="py-3 pr-4 text-slate-300">{row.tier}</td>
                  <td className="py-3 pr-4 text-right text-slate-300">₹{row.premiumPaid}</td>
                  <td className="py-3 pr-4 text-right text-slate-300">{row.claims}</td>
                  <td className="py-3 pr-4 text-right text-teal font-medium">₹{row.payoutReceived}</td>
                  <td className="py-3 text-right"><StatusBadge status={row.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] flex items-center justify-center p-4" onClick={() => setShowUpgradeModal(false)}>
          <div className="glass-card p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto animate-fadeInUp" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-heading text-xl font-bold text-white mb-4">Change Plan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {mockTiers.map((tier) => (
                <TierCard
                  key={tier.id}
                  tier={tier}
                  isSelected={selectedUpgrade === tier.id}
                  isCurrent={tier.name === policy.tier}
                  onSelect={setSelectedUpgrade}
                />
              ))}
            </div>
            {selectedUpgrade && selectedUpgrade !== policy.tier.toLowerCase() && (
              <div className="mt-4 glass-card p-4 animate-fadeIn">
                <p className="text-sm text-slate-300 mb-3">
                  Switch to <span className="text-teal font-semibold">{mockTiers.find((t) => t.id === selectedUpgrade)?.name}</span> for
                  ₹{mockTiers.find((t) => t.id === selectedUpgrade)?.weeklyPremium} next week?
                </p>
                <div className="flex gap-2">
                  <button onClick={handleUpgradeConfirm} className="btn-primary flex-1 text-sm py-2">Confirm</button>
                  <button onClick={() => setShowUpgradeModal(false)} className="btn-secondary flex-1 text-sm py-2">Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
