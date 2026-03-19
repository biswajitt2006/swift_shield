import { createContext, useContext, useState, useCallback } from "react";
import { mockRider, mockPolicy, mockClaims, mockAlerts, mockFraudQueue } from "../data/mockData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [rider, setRider] = useState(mockRider);
  const [policy, setPolicy] = useState(mockPolicy);
  const [claims, setClaims] = useState(mockClaims);
  const [alerts] = useState(mockAlerts);
  const [fraudQueue, setFraudQueue] = useState(mockFraudQueue);
  const [toasts, setToasts] = useState([]);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const updatePolicy = useCallback((updates) => {
    setPolicy((prev) => ({ ...prev, ...updates }));
  }, []);

  const toggleAutoRenew = useCallback(() => {
    setPolicy((prev) => ({ ...prev, autoRenew: !prev.autoRenew }));
  }, []);

  const approveFraudClaim = useCallback(
    (claimId) => {
      setFraudQueue((prev) => prev.filter((c) => c.claimId !== claimId));
      addToast(`Claim ${claimId} approved`, "success");
    },
    [addToast]
  );

  const rejectFraudClaim = useCallback(
    (claimId) => {
      setFraudQueue((prev) => prev.filter((c) => c.claimId !== claimId));
      addToast(`Claim ${claimId} rejected`, "error");
    },
    [addToast]
  );

  const value = {
    rider,
    setRider,
    policy,
    setPolicy,
    updatePolicy,
    toggleAutoRenew,
    claims,
    setClaims,
    alerts,
    fraudQueue,
    approveFraudClaim,
    rejectFraudClaim,
    toasts,
    addToast,
    isOnboarded,
    setIsOnboarded,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
