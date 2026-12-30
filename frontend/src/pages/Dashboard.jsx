import {
    ShieldCheck,
    Activity,
    AlertTriangle,
    CreditCard,
    RefreshCw
} from "lucide-react";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";

import API from "../services/api";

const COLORS = ["#2563EB", "#F43F5E"];

function Dashboard() {
    const [dashboardData, setDashboardData] = useState({
        total_transactions: 0,
        legitimate_transactions: 0,
        fraud_transactions: 0,
        fraud_rate: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [recentTransactions, setRecentTransactions] = useState([]);
    const [transactionsLoading, setTransactionsLoading] = useState(true);

    const fetchDashboardData = useCallback(async () => {
        try {
            const response = await API.get("/dashboard-stats");
            setDashboardData(response.data);
            setError("");
        } catch {
            setError("Unable to load dashboard statistics.");
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchRecentTransactions = useCallback(async () => {
        try {
            const response = await API.get("/transactions");
            setRecentTransactions(response.data.slice(0, 5));
        } catch {
            // Keep the last successful list visible if a refresh fails.
        } finally {
            setTransactionsLoading(false);
        }
    }, []);

    const refreshData = useCallback(() => {
        fetchDashboardData();
        fetchRecentTransactions();
    }, [fetchDashboardData, fetchRecentTransactions]);

    useEffect(() => {
        const initialRefresh = setTimeout(refreshData, 0);
        const interval = setInterval(refreshData, 10000);
        return () => {
            clearTimeout(initialRefresh);
            clearInterval(interval);
        };
    }, [refreshData]);

    const stats = [
        {
            title: "Total Transactions",
            value: dashboardData.total_transactions.toLocaleString(),
            icon: CreditCard,
            color: "text-blue-600 dark:text-blue-400",
            bg: "bg-blue-50 dark:bg-blue-950",
        },
        {
            title: "Legitimate Transactions",
            value: dashboardData.legitimate_transactions.toLocaleString(),
            icon: ShieldCheck,
            color: "text-emerald-600 dark:text-emerald-400",
            bg: "bg-emerald-50 dark:bg-emerald-950",
        },
        {
            title: "Fraud Detected",
            value: dashboardData.fraud_transactions.toLocaleString(),
            icon: AlertTriangle,
            color: "text-rose-600 dark:text-rose-400",
            bg: "bg-rose-50 dark:bg-rose-950",
        },
        {
            title: "Fraud Rate",
            value: `${dashboardData.fraud_rate}%`,
            icon: Activity,
            color: "text-violet-600 dark:text-violet-400",
            bg: "bg-violet-50 dark:bg-violet-950",
        },
    ];

    const distributionsData = [
        {
            name: "Legitimate",
            value: dashboardData.legitimate_transactions,
        },
        {
            name: "Fraudulent",
            value: dashboardData.fraud_transactions,
        },
    ];

    const comparisonsData = [
        {
            name: "Legitimate",
            transactions: dashboardData.legitimate_transactions,
        },
        {
            name: "Fraudulent",
            transactions: dashboardData.fraud_transactions,
        },
    ];

    return (
        <div className="space-y-8">

            {/* Dashboard Header */}

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Dashboard Overview
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        Monitor transaction activity and fraud detection insights.
                    </p>
                </div>

                <div className="w-fit rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 dark:border-emerald-900 dark:bg-emerald-950">
                    <span className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Live Database
                    </span>
                </div>
            </div>

            {/* Error Message */}

            {error && (
                <div className="rounded-lg bg-rose-50 p-4 text-sm text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                    {error}
                </div>
            )}

            {/* Statistics Cards */}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                    {stat.title}
                                </p>

                                <div className={`rounded-xl p-3 ${stat.bg}`}>
                                    <Icon size={21} className={stat.color} />
                                </div>
                            </div>

                            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                                {loading ? "..." : stat.value}
                            </h2>

                            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                                Based on analyzed transactions
                            </p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Charts */}

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Pie Chart */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        Transaction Distribution
                    </h2>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Distribution of legitimate and fraudulent transactions
                    </p>

                    <div className="mt-6 h-72">
                        {loading ? (
                            <div className="flex h-full items-center justify-center text-slate-400">
                                Loading chart...
                            </div>
                        ) : dashboardData.total_transactions === 0 ? (
                            <div className="flex h-full items-center justify-center text-slate-400">
                                No transaction data available.
                            </div>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={distributionsData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={75}
                                        outerRadius={110}
                                        paddingAngle={3}
                                        stroke="none"
                                    >
                                        {distributionsData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index]}
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip
                                        formatter={(value) =>
                                            Number(value).toLocaleString("en-US")
                                        }
                                        contentStyle={{
                                            backgroundColor: "#1E293B",
                                            border: "1px solid #475569",
                                            borderRadius: "10px",
                                            color: "#FFFFFF",
                                        }}
                                    />

                                    <Legend
                                        verticalAlign="bottom"
                                        formatter={(value) => (
                                            <span className="text-slate-600 dark:text-slate-300">
                                                {value}
                                            </span>
                                        )}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* Bar Chart */}

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        Transaction Comparison
                    </h2>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Total transactions by classification
                    </p>

                    <div className="mt-6 h-72">
                        {loading ? (
                            <div className="flex h-full items-center justify-center text-slate-400">
                                Loading chart...
                            </div>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={comparisonsData}
                                    margin={{
                                        top: 20,
                                        right: 10,
                                        left: 10,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#64748B"
                                        opacity={0.25}
                                    />

                                    <XAxis
                                        dataKey="name"
                                        tick={{ fontSize: 12, fill: "currentColor" }}
                                    />

                                    <YAxis
                                        tick={{ fontSize: 12, fill: "currentColor" }}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#1E293B",
                                            border: "1px solid #475569",
                                            borderRadius: "10px",
                                            color: "#FFFFFF",
                                        }}
                                    />

                                    <Bar
                                        dataKey="transactions"
                                        radius={[8, 8, 0, 0]}
                                        barSize={65}
                                    >
                                        {comparisonsData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index]}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
                <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-700">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Recent Transactions
                        </h2>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Latest 5 analyzed transactions
                        </p>
                    </div>

                    <button
                        onClick={refreshData}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                        <RefreshCw size={15} />
                        Refresh
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">

                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Risk Level</th>
                                <th className="px-6 py-4">Fraud Probability</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {transactionsLoading ? (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="px-6 py-8 text-center text-slate-400"
                                    >
                                        Loading transactions...
                                    </td>
                                </tr>
                            ) : recentTransactions.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="px-6 py-8 text-center text-slate-400"
                                    >
                                        No transactions available.
                                    </td>
                                </tr>
                            ) : (
                                recentTransactions.map((transaction) => (
                                    <tr
                                        key={transaction.id}
                                        className="hover:bg-slate-50 dark:hover:bg-slate-700/50"
                                    >
                                        <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                                            #{transaction.id}
                                        </td>

                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                            ${Number(transaction.amount).toFixed(2)}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${transaction.prediction === 1
                                                    ? "bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400"
                                                    : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                                                    }`}
                                            >
                                                {transaction.prediction === 1
                                                    ? "Fraudulent"
                                                    : "Legitimate"}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="font-medium text-slate-600 dark:text-slate-300">
                                                {transaction.risk_level}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                                            {Number(transaction.fraud_probability).toFixed(2)}%
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {/* Class Imbalance Alert */}

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950">
                <div className="flex items-start gap-3">
                    <AlertTriangle
                        className="mt-1 shrink-0 text-amber-600 dark:text-amber-400"
                        size={22}
                    />

                    <div>
                        <h3 className="font-bold text-amber-900 dark:text-amber-300">
                            Class Imbalance Alert
                        </h3>

                        <p className="mt-1 text-sm leading-relaxed text-amber-800 dark:text-amber-200">
                            The original European credit card dataset contains a highly
                            imbalanced distribution of legitimate and fraudulent
                            transactions. Accuracy alone is insufficient for evaluating
                            fraud detection models. Precision, Recall, F1-Score and PR-AUC
                            are important evaluation metrics.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Dashboard;