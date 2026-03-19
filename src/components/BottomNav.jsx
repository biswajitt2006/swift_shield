import { NavLink } from "react-router-dom";
import { LayoutDashboard, Shield, FileText, BarChart3, Settings } from "lucide-react";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/policy", icon: Shield, label: "Policy" },
  { to: "/claims", icon: FileText, label: "Claims" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/admin", icon: Settings, label: "Admin" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card" style={{ borderRadius: 0, borderBottom: "none", borderLeft: "none", borderRight: "none" }}>
      <div className="max-w-5xl mx-auto flex items-center justify-around py-2 px-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "text-teal"
                  : "text-slate-500 hover:text-slate-300"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`transition-transform duration-300 ${isActive ? "animate-bounceIn" : ""}`}>
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
                </div>
                <span className="text-[10px] font-medium">{label}</span>
                {isActive && (
                  <div className="w-1 h-1 rounded-full bg-teal mt-0.5" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
