import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, ShieldCheck, X } from "lucide-react";

const pageTitles = {
  "/": ["Security Overview", "Monitor and analyze transaction activity"],
  "/fraud-detection": ["Fraud Detection", "Analyze a transaction for potential fraud"],
  "/transactions": ["Transactions", "Review analyzed transaction activity"],
  "/model-performance": ["Model Performance", "Review model evaluation metrics"],
  "/settings": ["Settings", "Manage your FraudShield preferences"],
};

function Navbar({ onMenuClick, menuOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [title, subtitle] = pageTitles[location.pathname] ?? pageTitles["/"];

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/transactions?search=${encodeURIComponent(query)}` : "/transactions");
    setMobileSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button type="button" onClick={onMenuClick} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" className="shrink-0 rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden">{menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}</button>
          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">{title}</h2>
            <p className="mt-0.5 hidden truncate text-xs text-slate-500 dark:text-slate-400 sm:block">{subtitle}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <form onSubmit={submitSearch} role="search" className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800 md:flex">
            <Search size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
            <input type="search" aria-label="Search transactions" placeholder="Search transactions" value={search} onChange={(event) => setSearch(event.target.value)} className="w-36 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-white lg:w-48" />
            <button type="submit" className="sr-only">Search transactions</button>
          </form>

          <button type="button" onClick={() => setMobileSearchOpen((open) => !open)} aria-label={mobileSearchOpen ? "Close transaction search" : "Open transaction search"} aria-expanded={mobileSearchOpen} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden">
            {mobileSearchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950 sm:h-10 sm:w-10"><ShieldCheck size={19} className="text-blue-700 dark:text-blue-300" /></div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-800 dark:text-white">Admin</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Security Panel</p>
            </div>
          </div>
        </div>
      </div>

      {mobileSearchOpen && (
        <form onSubmit={submitSearch} role="search" className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800 md:hidden">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-800">
            <Search size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
            <input type="search" autoFocus aria-label="Search transactions" placeholder="Search transactions" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-white" />
          </label>
          <button type="submit" className="rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">Search</button>
        </form>
      )}
    </header>
  );
}

export default Navbar;
