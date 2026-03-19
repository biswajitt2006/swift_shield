import { useApp } from "../context/AppContext";
import { CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";

const icons = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
  info: Info,
};

const colors = {
  success: { bg: "rgba(0,212,170,0.12)", border: "rgba(0,212,170,0.3)", text: "#00D4AA" },
  warning: { bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.3)", text: "#F59E0B" },
  error: { bg: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)", text: "#EF4444" },
  info: { bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.3)", text: "#3B82F6" },
};

export default function Toast() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-16 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || icons.info;
        const color = colors[toast.type] || colors.info;
        return (
          <div
            key={toast.id}
            className="animate-slideInRight flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl"
            style={{
              background: color.bg,
              border: `1px solid ${color.border}`,
              backdropFilter: "blur(16px)",
            }}
          >
            <Icon size={18} style={{ color: color.text, flexShrink: 0 }} />
            <span className="text-sm font-medium text-white">{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
