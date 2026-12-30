import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const FraudDetection = lazy(() => import("./pages/FraudDetection"));
const Transactions = lazy(() => import("./pages/Transactions"));
const ModelPerformance = lazy(() => import("./pages/ModelPerformance"));
const Settings = lazy(() => import("./pages/Settings"));

function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen min-w-0 bg-background font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button type="button" aria-label="Close navigation menu" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-[2px] lg:hidden" />
      )}
      <div className="min-h-screen min-w-0 lg:pl-64">
        <Navbar menuOpen={sidebarOpen} onMenuClick={() => setSidebarOpen((open) => !open)} />
        <main className="min-h-[calc(100vh-4rem)] px-4 py-6 pb-10 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
          <Suspense fallback={<div role="status" className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">Loading page…</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/fraud-detection" element={<FraudDetection />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/model-performance" element={<ModelPerformance />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
}

function App() {
  return <BrowserRouter><ThemeProvider><AppShell /></ThemeProvider></BrowserRouter>;
}

export default App;
