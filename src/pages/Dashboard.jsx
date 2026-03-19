import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Wallet, ShieldCheck, TrendingUp, IndianRupee, CloudRain, RefreshCw, BarChart3, ArrowUpRight, Bot } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { mockWeeklyEarnings, mockAlerts } from "../data/mockData";
import { useApp } from "../context/AppContext";
import KPICard from "../components/KPICard";
import DisruptionAlert from "../components/DisruptionAlert";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div className="glass-card p-3 text-xs" style={{ border: "1px solid #00D4AA44" }}>
      <p className="text-white font-heading font-semibold mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: ₹{p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { rider, policy, alerts } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const redAlert = alerts.find((a) => a.severity === "red");

  if (loading) {
    return (
      <div className="page-transition px-4 py-6 max-w-5xl mx-auto">
        <div className="skeleton h-8 w-48 mb-6" />
        <div className="skeleton h-24 w-full mb-4 rounded-xl" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28 rounded-xl" />)}
        </div>
        <div className="skeleton h-64 w-full mt-6 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="page-transition px-4 py-6 max-w-5xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-xl font-bold text-white">Good morning, {rider.name.split(" ")[0]} 👋</h1>
          <p className="text-xs text-slate-400 mt-1">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
          </p>
        </div>
        <div className="glass-card px-3 py-2 flex items-center gap-2 text-sm">
          <CloudRain size={16} className="text-blue" />
          <span className="text-slate-300">🌧 28°C</span>
        </div>
      </div>

      {/* Active Alert Banner */}
      {redAlert && (
        <div
          className="mb-4 rounded-xl p-4 flex items-start gap-3 animate-fadeInUp"
          style={{
            background: "linear-gradient(135deg, rgba(239,68,68,0.12), rgba(245,158,11,0.08))",
            border: "1px solid rgba(239,68,68,0.25)",
          }}
        >
          <span className="relative flex h-3 w-3 mt-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-coral" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">⚠ ACTIVE DISRUPTION: {redAlert.type} — IMD Red Alert in your zone</p>
            <p className="text-xs text-slate-400 mt-1">Claim auto-initiated · Est. payout ₹{redAlert.estimatedPayout} · Processing</p>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <KPICard icon={Wallet} label="This Week" value="₹3,200" sub="Earnings" delay={0} />
        <KPICard icon={ShieldCheck} label="Protected" value="₹350" sub="This week" color="#F59E0B" delay={100} />
        <KPICard icon={TrendingUp} label="Policy" value={policy.tier} sub={`Expires Mar 23`} color="#3B82F6" delay={200} />
        <KPICard icon={IndianRupee} label="Total Payouts" value="₹1,800" sub="All time" color="#A855F7" delay={300} />
      </div>

      {/* Earnings Chart */}
      <div className="glass-card p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold text-white">8-Week Earnings Overview</h2>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={mockWeeklyEarnings} barGap={2}>
            <XAxis dataKey="week" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, color: "#94A3B8" }}
            />
            <Bar dataKey="earned" name="Earned" stackId="a" fill="#00D4AA" radius={[0, 0, 0, 0]} />
            <Bar dataKey="protected" name="Protected" stackId="a" fill="#F59E0B" radius={[0, 0, 0, 0]} />
            <Bar dataKey="lost" name="Lost" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Live Disruption Feed */}
      <div className="glass-card p-5 mb-6">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Live Disruption Feed</h2>
        <div className="flex flex-col gap-3">
          {alerts.map((alert) => (
            <DisruptionAlert key={alert.id} alert={alert} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <button onClick={() => navigate("/policy")} className="glass-card glass-card-hover p-4 flex flex-col items-center gap-2 text-center">
          <RefreshCw size={20} className="text-teal" />
          <span className="text-xs text-slate-300">Renew Policy</span>
        </button>
        <button onClick={() => navigate("/claims")} className="glass-card glass-card-hover p-4 flex flex-col items-center gap-2 text-center">
          <ArrowUpRight size={20} className="text-amber" />
          <span className="text-xs text-slate-300">View Claims</span>
        </button>
        <button onClick={() => navigate("/analytics")} className="glass-card glass-card-hover p-4 flex flex-col items-center gap-2 text-center">
          <BarChart3 size={20} className="text-blue" />
          <span className="text-xs text-slate-300">View Analytics</span>
        </button>
      </div>

      {/* AI Insight Card */}
      <div
        className="glass-card p-5"
        style={{ borderColor: "rgba(0,212,170,0.2)" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Bot size={18} className="text-teal" />
          <span className="font-heading font-semibold text-white text-sm">AI Insight for this week</span>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          Monsoon risk is <span className="text-amber font-semibold">40% higher</span> than last week in Dharavi Zone 4.
          Your Standard plan covers up to ₹1,200. Consider upgrading to Pro for the next 2 weeks.
        </p>
        <button
          onClick={() => navigate("/policy")}
          className="mt-3 text-sm text-teal font-semibold flex items-center gap-1 hover:underline"
        >
          Upgrade to Pro <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}
