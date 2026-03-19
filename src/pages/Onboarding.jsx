import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, User, FileCheck, Brain, CreditCard, Check, Shield, ArrowRight, ChevronLeft, Star, Loader2 } from "lucide-react";
import { mockRider, mockTiers } from "../data/mockData";
import { useApp } from "../context/AppContext";
import TierCard from "../components/TierCard";

const steps = [
  { icon: Phone, label: "Phone" },
  { icon: User, label: "Profile" },
  { icon: FileCheck, label: "KYC" },
  { icon: Brain, label: "Risk AI" },
  { icon: CreditCard, label: "Payment" },
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { addToast, setIsOnboarded } = useApp();

  return (
    <div className="min-h-screen bg-navy-dark flex flex-col">
      {/* Progress Bar */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          {step > 1 && (
            <button onClick={() => setStep((s) => s - 1)} className="text-slate-400 hover:text-white transition-colors">
              <ChevronLeft size={20} />
            </button>
          )}
          <span className="text-xs text-slate-400 ml-auto">Step {step} of 5</span>
        </div>
        <div className="flex gap-1.5">
          {steps.map((s, i) => (
            <div
              key={i}
              className="flex-1 h-1.5 rounded-full transition-all duration-500"
              style={{
                background: i + 1 <= step
                  ? "linear-gradient(90deg, #00D4AA, #00B894)"
                  : "rgba(255,255,255,0.06)",
              }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {steps.map((s, i) => (
            <div key={i} className={`flex flex-col items-center gap-1 ${i + 1 <= step ? "text-teal" : "text-slate-600"}`}>
              <s.icon size={14} />
              <span className="text-[9px] font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 px-4 py-6 page-transition" key={step}>
        {step === 1 && <StepPhone onNext={() => { setStep(2); addToast("Phone verified!", "success"); }} />}
        {step === 2 && <StepProfile onNext={() => setStep(3)} />}
        {step === 3 && <StepKYC onNext={() => { setStep(4); addToast("KYC Verified!", "success"); }} />}
        {step === 4 && <StepRiskProfile onNext={() => setStep(5)} />}
        {step === 5 && (
          <StepPayment
            onComplete={() => {
              setIsOnboarded(true);
              navigate("/dashboard");
            }}
          />
        )}
      </div>
    </div>
  );
}

/* ---------- Step 1: Phone Verification ---------- */
function StepPhone({ onNext }) {
  const [phone, setPhone] = useState("+91 98765 43210");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const otpRefs = useRef([]);

  const handleSendOTP = () => {
    setOtpSent(true);
    setTimeout(() => {
      setOtp(["1", "2", "3", "4"]);
    }, 2000);
  };

  const handleVerify = () => {
    if (otp.join("") === "1234") {
      onNext();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="max-w-sm mx-auto">
      <h2 className="font-heading text-2xl font-bold text-white mb-2">Enter your mobile number</h2>
      <p className="text-sm text-slate-400 mb-6">We&apos;ll send a verification code to get you started</p>

      <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Mobile Number</label>
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-lg font-heading focus:outline-none focus:border-teal transition-colors"
        placeholder="+91 XXXXX XXXXX"
      />

      {!otpSent ? (
        <button onClick={handleSendOTP} className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
          Send OTP <ArrowRight size={16} />
        </button>
      ) : (
        <div className="mt-6 animate-fadeInUp">
          <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Enter OTP</label>
          <div className={`flex gap-3 ${error ? "animate-[shake_0.3s_ease-in-out]" : ""}`}>
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                ref={(el) => (otpRefs.current[i] = el)}
                type="text"
                maxLength={1}
                value={otp[i]}
                onChange={(e) => {
                  const newOtp = [...otp];
                  newOtp[i] = e.target.value;
                  setOtp(newOtp);
                  if (e.target.value && i < 3) otpRefs.current[i + 1]?.focus();
                }}
                className="w-14 h-14 bg-white/5 border border-white/10 rounded-xl text-center text-white text-xl font-heading focus:outline-none focus:border-teal transition-colors"
              />
            ))}
          </div>
          <button onClick={handleVerify} className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
            Verify & Continue <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Step 2: Basic Profile ---------- */
function StepProfile({ onNext }) {
  const [name, setName] = useState(mockRider.name);
  const [city, setCity] = useState(mockRider.city);
  const [platform, setPlatform] = useState(mockRider.platform);

  return (
    <div className="max-w-sm mx-auto">
      <h2 className="font-heading text-2xl font-bold text-white mb-2">Basic Profile</h2>
      <p className="text-sm text-slate-400 mb-6">Tell us a bit about yourself</p>

      <div className="flex flex-col gap-4">
        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">City</label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors appearance-none"
            style={{ backgroundImage: "none" }}
          >
            {["Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Pune"].map((c) => (
              <option key={c} value={c} className="bg-navy-dark">{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Delivery Platform</label>
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors appearance-none"
          >
            {["Blinkit", "Zepto", "Swiggy Instamart"].map((p) => (
              <option key={p} value={p} className="bg-navy-dark">{p}</option>
            ))}
          </select>
        </div>
      </div>

      <button onClick={onNext} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
        Continue <ArrowRight size={16} />
      </button>
    </div>
  );
}

/* ---------- Step 3: KYC Verification ---------- */
function StepKYC({ onNext }) {
  const [aadhaar, setAadhaar] = useState("");
  const [platformId, setPlatformId] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    if (aadhaar.length < 12 || !platformId) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 2000);
  };

  return (
    <div className="max-w-sm mx-auto">
      <h2 className="font-heading text-2xl font-bold text-white mb-2">KYC Verification</h2>
      <p className="text-sm text-slate-400 mb-6">Quick verification to activate your protection</p>

      <div className="flex flex-col gap-4">
        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Aadhaar Number</label>
          <input
            value={aadhaar}
            onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))}
            placeholder="XXXX XXXX XXXX"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Platform Delivery ID</label>
          <input
            value={platformId}
            onChange={(e) => setPlatformId(e.target.value)}
            placeholder="e.g. BLK-28471"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors"
          />
        </div>
      </div>

      {loading && (
        <div className="mt-6 glass-card p-4 flex items-center gap-3 animate-fadeIn">
          <Loader2 size={18} className="text-teal animate-spin" />
          <span className="text-sm text-slate-300">Verifying with DigiLocker...</span>
        </div>
      )}

      {verified && (
        <div className="mt-6 flex flex-col gap-2 animate-fadeInUp">
          <div className="flex items-center gap-2 text-teal text-sm">
            <Check size={16} className="rounded-full bg-teal/20 p-0.5" /> Aadhaar verified
          </div>
          <div className="flex items-center gap-2 text-teal text-sm">
            <Check size={16} className="rounded-full bg-teal/20 p-0.5" /> Platform ID verified
          </div>
        </div>
      )}

      {!verified ? (
        <button
          onClick={handleVerify}
          disabled={aadhaar.length < 12 || !platformId || loading}
          className="btn-primary w-full mt-6 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? <><Loader2 size={16} className="animate-spin" /> Verifying...</> : <>Verify & Continue <ArrowRight size={16} /></>}
        </button>
      ) : (
        <button onClick={onNext} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
          Continue <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}

/* ---------- Step 4: AI Risk Profiling ---------- */
function StepRiskProfile({ onNext }) {
  const [loadingSteps, setLoadingSteps] = useState([]);
  const [showProfile, setShowProfile] = useState(false);

  const analysisSteps = [
    "Analysing your zone's 90-day disruption history",
    "Calculating seasonal risk factors (Monsoon — High)",
    "Benchmarking against 1,240 riders in your area",
    "AI risk profile generated",
  ];

  useEffect(() => {
    analysisSteps.forEach((_, i) => {
      setTimeout(() => {
        setLoadingSteps((prev) => [...prev, i]);
      }, 800 * (i + 1));
    });
    setTimeout(() => setShowProfile(true), 800 * analysisSteps.length + 500);
  }, []);

  return (
    <div className="max-w-sm mx-auto">
      <h2 className="font-heading text-2xl font-bold text-white mb-2">AI Risk Profiling</h2>
      <p className="text-sm text-slate-400 mb-6">Our AI is analyzing your zone and risk factors</p>

      <div className="flex flex-col gap-3 mb-6">
        {analysisSteps.map((stepText, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 transition-all duration-500 ${
              loadingSteps.includes(i) ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            }`}
          >
            {loadingSteps.includes(i) ? (
              <div className="w-5 h-5 rounded-full bg-teal/20 flex items-center justify-center animate-bounceIn">
                <Check size={12} className="text-teal" />
              </div>
            ) : (
              <div className="w-5 h-5 rounded-full bg-white/5" />
            )}
            <span className="text-sm text-slate-300">{stepText}</span>
          </div>
        ))}
      </div>

      {showProfile && (
        <div className="glass-card p-5 animate-fadeInUp glow-teal">
          <div className="flex items-center gap-4">
            {/* Risk Gauge */}
            <div className="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="34" fill="none" stroke="#00D4AA" strokeWidth="6"
                  strokeDasharray={`${62 / 100 * 213.6} 213.6`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-heading text-lg font-bold text-white">62</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Risk Score</div>
              <div className="font-heading text-xl font-bold text-white">62 / 100</div>
              <div className="text-xs text-amber mt-1">Moderate-High Risk</div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-slate-400 text-xs">Zone</span>
              <div className="text-white font-medium">Dharavi - Zone 4</div>
            </div>
            <div>
              <span className="text-slate-400 text-xs">Recommended</span>
              <div className="text-teal font-medium">Standard · ₹59/wk</div>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3">🌧 Monsoon season — elevated rain risk in your zone</p>

          <button onClick={onNext} className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
            Choose My Plan <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Step 5: Plan Selection & Payment ---------- */
function StepPayment({ onComplete }) {
  const [selectedTier, setSelectedTier] = useState("standard");
  const [showPayment, setShowPayment] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const { addToast } = useApp();

  const selectedPlan = mockTiers.find((t) => t.id === selectedTier);

  const handleActivate = () => {
    setShowPayment(true);
  };

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      addToast("Policy Activated! 🎉", "success");
    }, 2000);
  };

  if (success) {
    return (
      <div className="max-w-sm mx-auto flex flex-col items-center text-center py-8">
        <div className="w-20 h-20 rounded-full bg-teal/20 flex items-center justify-center animate-bounceIn glow-teal mb-6">
          <Check size={36} className="text-teal" />
        </div>
        <h2 className="font-heading text-2xl font-bold text-white mb-2">Policy Activated! 🎉</h2>
        <div className="glass-card p-4 w-full mt-4 text-left">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-400">Policy ID</span>
            <span className="text-white font-mono">POL-9921</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-400">Coverage</span>
            <span className="text-white">₹{selectedPlan.coverageCap.toLocaleString()}/week</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Active until</span>
            <span className="text-white">Mar 23, 2025</span>
          </div>
        </div>
        <button onClick={onComplete} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
          Go to Dashboard <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  if (showPayment) {
    return (
      <div className="max-w-sm mx-auto animate-fadeInUp">
        <h2 className="font-heading text-2xl font-bold text-white mb-6">Complete Payment</h2>
        <div className="glass-card p-5">
          <div className="flex justify-between text-sm mb-3">
            <span className="text-slate-400">Plan</span>
            <span className="text-white font-semibold">{selectedPlan.name}</span>
          </div>
          <div className="flex justify-between text-sm mb-3">
            <span className="text-slate-400">Amount</span>
            <span className="text-teal font-heading font-bold text-lg">₹{selectedPlan.weeklyPremium}</span>
          </div>
          <div className="border-t border-white/5 my-3" />
          <div className="flex justify-between text-sm mb-3">
            <span className="text-slate-400">UPI ID</span>
            <span className="text-white font-mono text-xs">ravi.kumar@paytm</span>
          </div>
          <div className="flex justify-between text-sm mb-3">
            <span className="text-slate-400">Payer</span>
            <span className="text-white">Ravi Kumar</span>
          </div>
        </div>
        <button
          onClick={handlePay}
          disabled={processing}
          className="btn-primary w-full mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {processing ? (
            <><Loader2 size={16} className="animate-spin" /> Processing...</>
          ) : (
            <>Pay ₹{selectedPlan.weeklyPremium} via UPI</>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="font-heading text-2xl font-bold text-white mb-2">Choose Your Plan</h2>
      <p className="text-sm text-slate-400 mb-6">Select the protection level that works for you</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {mockTiers.map((tier) => (
          <TierCard
            key={tier.id}
            tier={tier}
            isSelected={selectedTier === tier.id}
            onSelect={setSelectedTier}
          />
        ))}
      </div>

      <button onClick={handleActivate} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
        Activate Policy <Shield size={16} />
      </button>
    </div>
  );
}
