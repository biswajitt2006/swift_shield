import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Toast from "./components/Toast";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Policy from "./pages/Policy";
import Claims from "./pages/Claims";
import Analytics from "./pages/Analytics";
import Admin from "./pages/Admin";

function AppLayout() {
  return (
    <div className="min-h-screen bg-navy-dark">
      <Navbar />
      <div className="pt-14 pb-20">
        <Outlet />
      </div>
      <BottomNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Standalone pages (no nav) */}
        <Route path="/" element={<><Landing /><Toast /></>} />
        <Route path="/onboarding" element={<><Onboarding /><Toast /></>} />

        {/* Pages with navbar + bottom nav */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/claims" element={<Claims />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
