import { useState, useEffect } from "react";
import { Users, Shield, IndianRupee, TrendingDown, AlertTriangle, Flag, CheckCircle, XCircle, Building2 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line,
} from "recharts";
import { mockAdminStats, mockDailyPayouts, mockPremiumVsPayout } from "../data/mockData";
import { useApp } from "../context/AppContext";
import KPICard from "../components/KPICard";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div className="glass-card p-3 text-xs" style={{ border: "1px solid #00D4AA44" }}>
      <p className="text-white font-heading font-semibold mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {typeof p.value === "number" && p.value < 1 ? `${(p.value * 100).toFixed(1)}%` : `₹${p.value.toLocaleString()}`}
        </p>
      ))}
    </div>
  );
};

function RiskBar({ score }) {
  const color = score <= 40 ? "#00D4AA" : score <= 65 ? "#F59E0B" : "#EF4444";
  return (
    <div className="flex items-center gap-2 w-28">
      <div className="flex-1 h-2 rounded-full bg-white/5">
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="text-xs font-heading font-bold w-7 text-right" style={{ color }}>{score}</span>
    </div>
  );
}

export default function Admin() {
  const { fraudQueue, approveFraudClaim, rejectFraudClaim } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="page-transition px-4 py-6 max-w-5xl mx-auto">
        <div className="skeleton h-8 w-56 mb-6" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}
        </div>
        <div className="skeleton h-64 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="page-transition px-4 py-6 max-w-5xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-xl font-bold text-white">SwiftShield Ops</h1>
          <p className="text-xs text-slate-400">Live Dashboard</p>
        </div>
        <div className="glass-card px-3 py-2 flex items-center gap-2 text-xs">
          <Building2 size={14} className="text-blue" />
          <span className="text-slate-300">Mumbai Region</span>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        <KPICard icon={Users} label="Total Riders" value={mockAdminStats.totalRiders.toLocaleString()} delay={0} />
        <KPICard icon={Shield} label="Active Policies" value={mockAdminStats.activePoliciesToday.toLocaleString()} color="#3B82F6" delay={50} />
        <KPICard icon={IndianRupee} label="Premiums/Week" value={`₹${(mockAdminStats.premiumsCollectedThisWeek / 100000).toFixed(1)}L`} color="#A855F7" delay={100} />
        <KPICard icon={IndianRupee} label="Payouts/Week" value={`₹${(mockAdminStats.payoutsThisWeek / 100000).toFixed(1)}L`} color="#F59E0B" delay={150} />
        <KPICard icon={TrendingDown} label="Loss Ratio" value={`${(mockAdminStats.lossRatio * 100).toFixed(1)}%`} color="#EF4444" delay={200} />
        <KPICard icon={Flag} label="Fraud Flagged" value={fraudQueue.length.toString()} sub={`${mockAdminStats.avgFraudScore} avg score`} color="#EF4444" delay={250} />
      </div>

      {/* Zone Risk Table */}
      <div className="glass-card p-5 mb-6">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Live Zone Risk Map</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase">
                <th className="text-left py-2 pr-4">Zone</th>
                <th className="text-left py-2 pr-4">City</th>
                <th className="text-left py-2 pr-4">Risk Score</th>
                <th className="text-right py-2 pr-4">Riders</th>
                <th className="text-right py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {[...mockAdminStats.zoneRiskMap]
                .sort((a, b) => b.riskScore - a.riskScore)
                .map((zone, i) => (
                  <tr key={i} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 text-white font-medium">{zone.zone}</td>
                    <td className="py-3 pr-4 text-slate-400">{zone.city}</td>
                    <td className="py-3 pr-4"><RiskBar score={zone.riskScore} /></td>
                    <td className="py-3 pr-4 text-right text-slate-300">{zone.activeRiders.toLocaleString()}</td>
                    <td className="py-3 text-right">
                      <span
                        className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold"
                        style={{
                          background: zone.riskScore > 70 ? "rgba(239,68,68,0.15)" : zone.riskScore > 50 ? "rgba(245,158,11,0.15)" : "rgba(0,212,170,0.15)",
                          color: zone.riskScore > 70 ? "#EF4444" : zone.riskScore > 50 ? "#F59E0B" : "#00D4AA",
                        }}
                      >
                        {zone.riskScore > 70 ? "High Risk" : zone.riskScore > 50 ? "Moderate" : "Low Risk"}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fraud Review Queue */}
      <div className="glass-card p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold text-white">Fraud Review Queue</h2>
          <span className="text-xs text-slate-400 bg-white/5 px-2 py-1 rounded-full">{fraudQueue.length} pending</span>
        </div>
        {fraudQueue.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm">
            <CheckCircle size={24} className="mx-auto mb-2 text-teal" />
            All fraud reviews completed
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {fraudQueue.map((item) => (
              <div
                key={item.claimId}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-white">{item.claimId}</span>
                    <span className="text-xs text-slate-400">{item.riderId}</span>
                    <span
                      className="text-xs font-bold px-1.5 py-0.5 rounded"
                      style={{
                        color: item.fraudScore > 70 ? "#EF4444" : "#F59E0B",
                        background: item.fraudScore > 70 ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)",
                      }}
                    >
                      FS: {item.fraudScore}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1 truncate">{item.reason}</div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => approveFraudClaim(item.claimId)}
                    className="w-8 h-8 rounded-lg bg-teal/15 flex items-center justify-center text-teal hover:bg-teal/25 transition-colors"
                    title="Approve"
                  >
                    <CheckCircle size={16} />
                  </button>
                  <button
                    onClick={() => rejectFraudClaim(item.claimId)}
                    className="w-8 h-8 rounded-lg bg-coral/15 flex items-center justify-center text-coral hover:bg-coral/25 transition-colors"
                    title="Reject"
                  >
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payout Volume Chart */}
      <div className="glass-card p-5 mb-6">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Daily Payout Volume (14 Days)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={mockDailyPayouts}>
            <XAxis dataKey="day" tick={{ fill: "#64748B", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#64748B", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 10, color: "#94A3B8" }} />
            <Bar dataKey="rain" name="Rain" stackId="a" fill="#3B82F6" />
            <Bar dataKey="outage" name="Outage" stackId="a" fill="#A855F7" />
            <Bar dataKey="heat" name="Heat" stackId="a" fill="#EF4444" />
            <Bar dataKey="flood" name="Flood" stackId="a" fill="#00D4AA" />
            <Bar dataKey="strike" name="Strike" stackId="a" fill="#F59E0B" />
            <Bar dataKey="pollution" name="Pollution" stackId="a" fill="#64748B" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Premium vs Payout Trend */}
      <div className="glass-card p-5">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Premium vs Payout Trend</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={mockPremiumVsPayout}>
            <XAxis dataKey="week" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="amount" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <YAxis yAxisId="ratio" orientation="right" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v * 100).toFixed(0)}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
            <Line yAxisId="amount" type="monotone" dataKey="premiums" name="Premiums" stroke="#00D4AA" strokeWidth={2.5} dot={{ fill: "#00D4AA", r: 3 }} />
            <Line yAxisId="amount" type="monotone" dataKey="payouts" name="Payouts" stroke="#F59E0B" strokeWidth={2.5} dot={{ fill: "#F59E0B", r: 3 }} />
            <Line yAxisId="ratio" type="monotone" dataKey="lossRatio" name="Loss Ratio" stroke="#EF4444" strokeWidth={2} strokeDasharray="6 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
