import React, { useState, useEffect } from "react";
import { TrendingUp, ShieldCheck, Percent, Bot, ArrowUpRight } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { mockWeeklyEarnings } from "../data/mockData";
import KPICard from "../components/KPICard";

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

const pieData = [
  { name: "Rain", value: 50, color: "#3B82F6" },
  { name: "Outage", value: 18, color: "#A855F7" },
  { name: "Heat", value: 14, color: "#EF4444" },
  { name: "Strike", value: 10, color: "#F59E0B" },
  { name: "Flood", value: 8, color: "#00D4AA" },
];

// Build heatmap data
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const times = ["6-9AM", "9-12PM", "12-3PM", "3-6PM", "6-9PM", "9-12AM"];
const heatmapData = days.map((day) =>
  times.map((time) => {
    // Seed some realistic patterns
    const isTuesday = day === "Tue";
    const isMorning = time === "6-9AM" || time === "9-12PM";
    const isEvening = time === "6-9PM";
    let val = Math.random() * 60;
    if (isTuesday && isMorning) val = 70 + Math.random() * 30;
    if (isEvening) val = Math.max(val, 40 + Math.random() * 30);
    return Math.round(val);
  })
);

function getHeatColor(val) {
  if (val < 30) return "rgba(0,212,170,0.25)";
  if (val < 50) return "rgba(0,212,170,0.45)";
  if (val < 70) return "rgba(245,158,11,0.45)";
  return "rgba(239,68,68,0.55)";
}

const earningsWithProtection = mockWeeklyEarnings.map((w) => ({
  ...w,
  withProtection: w.earned + w.protected,
  withoutProtection: w.earned - w.lost,
}));

const totalEarned = mockWeeklyEarnings.reduce((s, w) => s + w.earned, 0);
const totalProtected = mockWeeklyEarnings.reduce((s, w) => s + w.protected, 0);
const protectionRate = ((totalProtected / (totalProtected + mockWeeklyEarnings.reduce((s, w) => s + w.lost, 0))) * 100).toFixed(0);

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="page-transition px-4 py-6 max-w-5xl mx-auto">
        <div className="skeleton h-8 w-40 mb-6" />
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}
        </div>
        <div className="skeleton h-64 w-full rounded-xl mb-6" />
        <div className="skeleton h-48 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="page-transition px-4 py-6 max-w-5xl mx-auto pb-24">
      <h1 className="font-heading text-xl font-bold text-white mb-6">Earnings & Insights</h1>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <KPICard icon={TrendingUp} label="Total Earned" value={`₹${(totalEarned / 1000).toFixed(1)}k`} sub="Last 8 weeks" />
        <KPICard icon={ShieldCheck} label="Protected" value={`₹${totalProtected.toLocaleString()}`} sub="Claims received" color="#F59E0B" />
        <KPICard icon={Percent} label="Protection Rate" value={`${protectionRate}%`} sub="Income protected" color="#3B82F6" />
      </div>

      {/* Earnings Line Chart */}
      <div className="glass-card p-5 mb-6">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Earnings Protection Comparison</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={earningsWithProtection}>
            <XAxis dataKey="week" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="withProtection" name="With Protection" stroke="#00D4AA" strokeWidth={2.5} dot={{ fill: "#00D4AA", r: 4 }} />
            <Line type="monotone" dataKey="withoutProtection" name="Without Protection" stroke="#EF4444" strokeWidth={2} strokeDasharray="6 4" dot={{ fill: "#EF4444", r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Disruption Heatmap */}
      <div className="glass-card p-5 mb-6">
        <h2 className="font-heading text-lg font-semibold text-white mb-1">Disruption Frequency Heatmap</h2>
        <p className="text-xs text-slate-400 mb-4">Your zone — last 90 days</p>
        <div className="overflow-x-auto">
          <div style={{ display: "grid", gridTemplateColumns: `60px repeat(${times.length}, 1fr)`, gap: "3px" }}>
            {/* Header row */}
            <div />
            {times.map((t) => (
              <div key={t} className="text-[10px] text-slate-400 text-center py-1">{t}</div>
            ))}
            {/* Data rows */}
            {days.map((day, di) => (
              <React.Fragment key={day}>
                <div className="text-xs text-slate-400 flex items-center">{day}</div>
                {heatmapData[di].map((val, ti) => (
                  <div
                    key={`${di}-${ti}`}
                    className="rounded-md flex items-center justify-center text-[10px] font-medium h-8 transition-all hover:scale-110 cursor-default"
                    style={{ background: getHeatColor(val) }}
                    title={`${day} ${times[ti]}: ${val}%`}
                  >
                    {val}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3 text-[10px] text-slate-400">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "rgba(0,212,170,0.25)" }} /> Low</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "rgba(0,212,170,0.45)" }} /> Moderate</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "rgba(245,158,11,0.45)" }} /> High</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ background: "rgba(239,68,68,0.55)" }} /> Very High</span>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="glass-card p-5 mb-6">
        <h2 className="font-heading text-lg font-semibold text-white mb-4">Claim Breakdown by Type</h2>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              dataKey="value"
              stroke="none"
            >
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, color: "#94A3B8" }}
              formatter={(value) => <span style={{ color: "#94A3B8" }}>{value}</span>}
            />
            <Tooltip
              formatter={(value) => `${value}%`}
              contentStyle={{
                background: "rgba(13,20,36,0.95)",
                border: "1px solid rgba(0,212,170,0.3)",
                borderRadius: 12,
                padding: "8px 12px",
                color: "#E2E8F0",
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* AI Recommendations */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bot size={18} className="text-teal" />
          <h2 className="font-heading text-lg font-semibold text-white">AI Recommendations</h2>
        </div>
        <div className="flex flex-col gap-3">
          {[
            { text: "Peak disruption: Tuesdays 7–10 AM in your zone. ₹194 avg loss.", color: "#F59E0B" },
            { text: "Monsoon months (Jun–Sep) account for 62% of your total protected income.", color: "#3B82F6" },
            { text: "Upgrading to Pro would have added ₹340 more protection in the last 8 weeks.", color: "#00D4AA" },
          ].map((rec, i) => (
            <div
              key={i}
              className="p-3 rounded-xl flex items-start gap-3 animate-fadeInUp"
              style={{
                background: `${rec.color}08`,
                border: `1px solid ${rec.color}20`,
                animationDelay: `${i * 100}ms`,
              }}
            >
              <ArrowUpRight size={14} style={{ color: rec.color }} className="mt-0.5 shrink-0" />
              <span className="text-sm text-slate-300">{rec.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
