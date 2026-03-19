import { useApp } from "../context/AppContext";
import { Shield, User } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function Navbar() {
  const { rider } = useApp();
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/dashboard": return "Dashboard";
      case "/policy": return "Policy";
      case "/claims": return "Claims";
      case "/analytics": return "Analytics";
      case "/admin": return "Admin Panel";
      default: return "SwiftShield";
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card" style={{ borderRadius: 0, borderTop: "none", borderLeft: "none", borderRight: "none" }}>
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal to-teal-dark flex items-center justify-center">
            <Shield size={18} className="text-navy-dark" />
          </div>
          <span className="font-heading font-semibold text-white text-lg">{getTitle()}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400 hidden sm:block">{rider.name}</span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal/30 to-blue/30 flex items-center justify-center border border-white/10">
            <User size={16} className="text-teal" />
          </div>
        </div>
      </div>
    </nav>
  );
}
