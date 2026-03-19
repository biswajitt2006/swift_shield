const statusConfig = {
  paid: { label: "Paid", bg: "rgba(0,212,170,0.15)", color: "#00D4AA", border: "rgba(0,212,170,0.3)" },
  under_review: { label: "Under Review", bg: "rgba(245,158,11,0.15)", color: "#F59E0B", border: "rgba(245,158,11,0.3)" },
  rejected: { label: "Rejected", bg: "rgba(239,68,68,0.15)", color: "#EF4444", border: "rgba(239,68,68,0.3)" },
  active: { label: "Active", bg: "rgba(0,212,170,0.15)", color: "#00D4AA", border: "rgba(0,212,170,0.3)" },
  monitoring: { label: "Monitoring", bg: "rgba(59,130,246,0.15)", color: "#3B82F6", border: "rgba(59,130,246,0.3)" },
  auto_initiated: { label: "Claim Initiated", bg: "rgba(168,85,247,0.15)", color: "#A855F7", border: "rgba(168,85,247,0.3)" },
  completed: { label: "Completed", bg: "rgba(100,116,139,0.15)", color: "#94A3B8", border: "rgba(100,116,139,0.3)" },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.active;
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{
        background: config.bg,
        color: config.color,
        border: `1px solid ${config.border}`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full mr-1.5"
        style={{ background: config.color }}
      />
      {config.label}
    </span>
  );
}
