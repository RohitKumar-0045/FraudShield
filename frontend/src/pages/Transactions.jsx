import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { RefreshCw, Search, ShieldCheck, ShieldAlert } from "lucide-react";
import API from "../services/api";

const filters = [
  { id: "all", label: "All transactions" },
  { id: "legitimate", label: "Legitimate" },
  { id: "fraud", label: "Fraudulent" },
];

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const searchParam = searchParams.get("search") ?? "";
  const [searchState, setSearchState] = useState({ param: searchParam, value: searchParam });
  const search = searchState.param === searchParam ? searchState.value : searchParam;
  const setSearch = (value) => setSearchState({ param: searchParam, value });
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await API.get("/transactions");
      setTransactions(response.data);
    } catch {
      setError("Unable to load transactions. Check your backend connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialFetch = setTimeout(fetchTransactions, 0);
    return () => clearTimeout(initialFetch);
  }, [fetchTransactions]);

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return transactions.filter((transaction) => {
      const isFraud = Number(transaction.prediction) === 1;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "fraud" && isFraud) ||
        (statusFilter === "legitimate" && !isFraud);
      const haystack = [
        transaction.id,
        transaction.amount,
        transaction.transaction_status,
        transaction.risk_level,
        transaction.created_at,
      ].join(" ").toLowerCase();
      return matchesStatus && (!query || haystack.includes(query));
    });
  }, [transactions, search, statusFilter]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Activity</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Transaction History</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Search, filter, and review analyzed transactions.</p>
        </div>
        <button type="button" onClick={fetchTransactions} disabled={loading} className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60 dark:focus-visible:ring-offset-slate-950 sm:self-auto">
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} aria-hidden="true" />
          {loading ? "Refreshing" : "Refresh"}
        </button>
      </div>

      <section aria-label="Filter transactions" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <label className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:ring-blue-950">
          <Search size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
          <input type="search" aria-label="Search by transaction ID, amount, status, or risk" placeholder="Search ID, amount, status, or risk" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-white" />
          {search && <button type="button" onClick={() => setSearch("")} className="rounded-md px-2 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-700">Clear</button>}
        </label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Transaction status">
          {filters.map((filter) => {
            const selected = statusFilter === filter.id;
            return <button key={filter.id} type="button" aria-pressed={selected} onClick={() => setStatusFilter(filter.id)} className={`min-h-10 rounded-lg px-3.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm ${selected ? "bg-slate-900 text-white dark:bg-blue-600" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"}`}>{filter.label}</button>;
          })}
        </div>
      </section>

      {error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
          <p>{error}</p>
          <button type="button" onClick={fetchTransactions} className="mt-3 font-semibold underline underline-offset-2">Try again</button>
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="md:hidden">
              {loading ? (
                <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">Loading transactions…</p>
              ) : filteredTransactions.length === 0 ? (
                <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">No transactions match these filters.</p>
              ) : (
                <ul className="space-y-3 p-3">
                  {filteredTransactions.map((transaction) => {
                    const isFraud = Number(transaction.prediction) === 1;
                    return (
                      <li key={transaction.id}>
                        <article className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Transaction</p>
                              <h2 className="mt-0.5 font-bold text-slate-900 dark:text-white">#{transaction.id}</h2>
                            </div>
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${isFraud ? "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"}`}>
                              {isFraud ? <ShieldAlert size={13} aria-hidden="true" /> : <ShieldCheck size={13} aria-hidden="true" />}
                              {transaction.transaction_status}
                            </span>
                          </div>
                          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                            <div><dt className="text-xs text-slate-500 dark:text-slate-400">Amount</dt><dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">${Number(transaction.amount).toFixed(2)}</dd></div>
                            <div><dt className="text-xs text-slate-500 dark:text-slate-400">Risk level</dt><dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{transaction.risk_level}</dd></div>
                            <div><dt className="text-xs text-slate-500 dark:text-slate-400">Fraud probability</dt><dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{Number(transaction.fraud_probability).toFixed(2)}%</dd></div>
                            <div><dt className="text-xs text-slate-500 dark:text-slate-400">Date</dt><dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{formatDate(transaction.created_at)}</dd></div>
                          </dl>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
                  <tr>
                    <th scope="col" className="px-5 py-4 lg:px-6">Transaction ID</th>
                    <th scope="col" className="px-5 py-4 lg:px-6">Amount</th>
                    <th scope="col" className="px-5 py-4 lg:px-6">Status</th>
                    <th scope="col" className="px-5 py-4 lg:px-6">Fraud Probability</th>
                    <th scope="col" className="px-5 py-4 lg:px-6">Risk Level</th>
                    <th scope="col" className="px-5 py-4 lg:px-6">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {loading ? (
                    <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">Loading transactions…</td></tr>
                  ) : filteredTransactions.length === 0 ? (
                    <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">No transactions match these filters.</td></tr>
                  ) : filteredTransactions.map((transaction) => {
                    const isFraud = Number(transaction.prediction) === 1;
                    return (
                      <motion.tr key={transaction.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60">
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800 dark:text-slate-200 lg:px-6">#{transaction.id}</td>
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700 dark:text-slate-300">${Number(transaction.amount).toFixed(2)}</td>
                        <td className="px-5 py-4 lg:px-6"><span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${isFraud ? "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"}`}>{isFraud ? <ShieldAlert size={14} aria-hidden="true" /> : <ShieldCheck size={14} aria-hidden="true" />}{transaction.transaction_status}</span></td>
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700 dark:text-slate-300">{Number(transaction.fraud_probability).toFixed(2)}%</td>
                        <td className="whitespace-nowrap px-5 py-4 lg:px-6"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{transaction.risk_level}</span></td>
                        <td className="whitespace-nowrap px-5 py-4 text-slate-500 dark:text-slate-400 lg:px-6">{formatDate(transaction.created_at)}</td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <p aria-live="polite" className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filteredTransactions.length}</span> of {transactions.length} transactions
          </p>
        </>
      )}
    </div>
  );
}

export default Transactions;
