import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, ArrowRight, Zap, Users, Clock, ChevronRight } from "lucide-react";
import { mockRecentPayouts } from "../data/mockData";

export default function Landing() {
  const navigate = useNavigate();
  const [tickerIndex, setTickerIndex] = useState(0);
  const [fadeClass, setFadeClass] = useState("opacity-100");

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeClass("opacity-0");
      setTimeout(() => {
        setTickerIndex((prev) => (prev + 1) % mockRecentPayouts.length);
        setFadeClass("opacity-100");
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen animated-gradient-bg flex flex-col relative overflow-hidden">
      {/* Particle / decorative dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-teal/10"
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `fadeIn ${Math.random() * 3 + 2}s ease-in-out infinite alternate`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
        <div
          className="absolute w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #00D4AA22, transparent 70%)",
            top: "10%",
            right: "-10%",
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, #3B82F622, transparent 70%)",
            bottom: "10%",
            left: "-5%",
          }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
        {/* Logo */}
        <div className="animate-fadeInUp flex items-center gap-3 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal to-teal-dark flex items-center justify-center shadow-lg glow-teal">
            <Shield size={30} className="text-navy-dark" />
          </div>
          <div>
            <h1 className="font-heading text-3xl font-bold text-white">Swift<span className="text-teal">Shield</span></h1>
          </div>
        </div>

        {/* Tagline */}
        <h2
          className="animate-fadeInUp text-center font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white max-w-xl leading-tight"
          style={{ animationDelay: "100ms" }}
        >
          Your earnings, protected.{" "}
          <span className="gradient-text">Even when the weather isn&apos;t.</span>
        </h2>

        {/* Subtext */}
        <p
          className="animate-fadeInUp text-center text-slate-400 mt-4 max-w-md text-sm sm:text-base"
          style={{ animationDelay: "200ms" }}
        >
          India&apos;s first AI-powered parametric income insurance for Q-Commerce delivery partners
        </p>

        {/* CTAs */}
        <div
          className="animate-fadeInUp flex flex-col sm:flex-row gap-3 mt-8"
          style={{ animationDelay: "300ms" }}
        >
          <button
            onClick={() => navigate("/onboarding")}
            className="btn-primary flex items-center gap-2 text-base"
            id="cta-get-protected"
          >
            Get Protected <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="btn-secondary flex items-center gap-2 text-base"
            id="cta-view-demo"
          >
            View Demo Dashboard <ChevronRight size={18} />
          </button>
        </div>

        {/* Trust Bar */}
        <div
          className="animate-fadeInUp mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400"
          style={{ animationDelay: "400ms" }}
        >
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-teal" />
            <span>12,000+ riders protected</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <Zap size={14} className="text-amber" />
            <span>₹28L+ payouts disbursed</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-blue" />
            <span>Avg payout time: 2hrs</span>
          </div>
        </div>
      </div>

      {/* Scrolling Ticker */}
      <div className="relative z-10 border-t border-white/5 bg-white/[0.02] py-3">
        <div className={`text-center text-xs text-slate-500 transition-opacity duration-400 ${fadeClass}`}>
          💸 {mockRecentPayouts[tickerIndex]}
        </div>
      </div>
    </div>
  );
}
