import { CloudRain, Wind, Thermometer, Waves, AlertTriangle, WifiOff } from "lucide-react";
import StatusBadge from "./StatusBadge";

const iconMap = {
  "cloud-rain": CloudRain,
  "CloudRain": CloudRain,
  "wifi-off": WifiOff,
  "WifiOff": WifiOff,
  "Wind": Wind,
  "Thermometer": Thermometer,
  "Waves": Waves,
  "AlertTriangle": AlertTriangle,
};

const severityColors = {
  red: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.2)", dot: "#EF4444" },
  amber: { bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.2)", dot: "#F59E0B" },
};

export default function DisruptionAlert({ alert }) {
  const Icon = iconMap[alert.icon] || AlertTriangle;
  const severity = severityColors[alert.severity] || severityColors.amber;
  const timeAgo = getTimeAgo(alert.triggeredAt);

  return (
    <div
      className="rounded-xl p-4 flex items-start gap-3 transition-all duration-300 hover:scale-[1.01]"
      style={{
        background: severity.bg,
        border: `1px solid ${severity.border}`,
      }}
    >
      <div className="relative mt-0.5">
        <Icon size={20} style={{ color: severity.dot }} />
        <span
          className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full"
          style={{
            background: severity.dot,
            animation: "pulse 2s infinite",
            boxShadow: `0 0 8px ${severity.dot}`,
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-heading font-semibold text-white text-sm">{alert.type}</span>
          <StatusBadge status={alert.claimStatus} />
        </div>
        <p className="text-sm text-slate-300 mt-1">{alert.message}</p>
        <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
          <span>{timeAgo}</span>
          {alert.estimatedPayout && (
            <span className="text-teal font-medium">Est. payout: ₹{alert.estimatedPayout}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function getTimeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
