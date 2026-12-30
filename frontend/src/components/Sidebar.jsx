import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Activity, ArrowLeftRight, LayoutDashboard, Settings, ShieldAlert, ShieldCheck, X } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Fraud Detection", path: "/fraud-detection", icon: ShieldAlert },
  { name: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { name: "Model Performance", path: "/model-performance", icon: Activity },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar({ isOpen, onClose }) {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width: 1024px)").matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateViewport = (event) => setIsDesktop(event.matches);
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const linkStyle = ({ isActive }) =>
    `flex min-h-11 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
      isActive
        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  return (
    <aside id="primary-navigation" aria-label="Primary navigation" aria-hidden={!isOpen && !isDesktop} inert={!isOpen && !isDesktop} className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-sidebar px-5 py-5 shadow-xl transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:w-64 lg:translate-x-0 lg:shadow-none ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="mb-9 flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-2 dark:bg-blue-950"><ShieldCheck size={27} className="text-blue-700 dark:text-blue-300" /></div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">FraudShield</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Intelligent Security</p>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close navigation menu" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"><X size={19} /></button>
      </div>

      <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">Workspace</p>
      <nav className="flex flex-col gap-1.5">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink key={name} to={path} end={path === "/"} onClick={onClose} className={linkStyle}>
            <Icon size={19} aria-hidden="true" /><span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-5 dark:border-slate-800">
        <div className="rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 p-4 dark:from-slate-800 dark:to-slate-800">
          <p className="text-sm font-bold text-blue-700 dark:text-blue-300">FraudShield AI</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">ML-powered transaction security</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
