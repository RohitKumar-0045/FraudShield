import { useState } from "react";
import { motion } from "framer-motion";
import {
    ShieldCheck,
    AlertTriangle,
    ScanSearch,
    Loader2,
    RotateCcw
} from "lucide-react";
import { predictTransaction } from "../services/api";

const initialValues = {
    Time: 0,
    ...Object.fromEntries(
        Array.from({ length: 28 }, (_, i) => [`V${i + 1}`, 0])
    ),
    Amount: 1,
};

function FraudDetection() {
    const [formData, setFormData] = useState(initialValues);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const payload = Object.fromEntries(
                Object.entries(formData).map(([key, value]) => [
                    key,
                    Number(value),
                ])
            );

            

            const response = await predictTransaction(payload);
            setResult(response);
        } catch (err) {
            const errorDetail = err.response?.data?.detail;

            if (Array.isArray(errorDetail)) {
                setError(
                    errorDetail.map((item) => `${item.loc?.join(".")}: ${item.msg}`).join(", ")
                );
            } else {
                setError(
                    typeof errorDetail === "string"
                        ? errorDetail
                        : "Unable to analyze transaction. Check whether the backend is running."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData(initialValues);
        setResult(null);
        setError("");
    };

    return (
        <div className="space-y-6 sm:space-y-8">

            <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Fraud Detection
                </h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    Analyze transaction data using our machine learning model.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                <div className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6 xl:col-span-2">

                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                Transaction Information
                            </h2>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                Enter all 30 model features.
                            </p>
                        </div>

                        <button
                            onClick={resetForm}
                            type="button"
                            className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                            <RotateCcw size={15} />
                            Reset
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            {["Time", "Amount"].map((field) => (
                                <div key={field}>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        {field}
                                    </label>

                                    <input
                                        type="number"
                                        step="any"
                                        min="0"
                                        required
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-slate-200 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                                    />
                                </div>
                            ))}

                        </div>

                        <div>
                            <div className="mb-4">
                                <h3 className="font-bold text-slate-800 dark:text-slate-200">
                                    PCA Transaction Features
                                </h3>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                    Anonymized features extracted from transaction data.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">

                                {Array.from({ length: 28 }, (_, i) => {
                                    const field = `V${i + 1}`;

                                    return (
                                        <div key={field}>
                                            <label className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                                                {field}
                                            </label>

                                            <input
                                                type="number"
                                                step="any"
                                                required
                                                name={field}
                                                value={formData[field]}
                                                onChange={handleChange}
                                                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-200 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950"
                                            />
                                        </div>
                                    );
                                })}

                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Analyzing Transaction...
                                </>
                            ) : (
                                <>
                                    <ScanSearch size={20} />
                                    Analyze Transaction
                                </>
                            )}
                        </button>

                    </form>
                </div>

                <div className="space-y-6">

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl bg-blue-50 dark:bg-blue-950 p-3">
                                <ShieldCheck className="text-blue-600 dark:text-blue-400" size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white">
                                    AI Analysis
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Prediction results
                                </p>
                            </div>
                        </div>

                        {!result && !loading && (
                            <div className="py-12 text-center">
                                <ScanSearch
                                    size={45}
                                    className="mx-auto text-slate-300"
                                />
                                <p className="mt-4 font-semibold text-slate-700 dark:text-slate-300">
                                    Awaiting Analysis
                                </p>
                                <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
                                    Submit transaction details to receive predictions.
                                </p>
                            </div>
                        )}

                        {loading && (
                            <div className="py-12 text-center">
                                <Loader2
                                    size={45}
                                    className="mx-auto animate-spin text-blue-600 dark:text-blue-400"
                                />
                                <p className="mt-4 font-semibold text-slate-700 dark:text-slate-300">
                                    Analyzing Transaction
                                </p>
                                <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">
                                    Processing transaction features...
                                </p>
                            </div>
                        )}

                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-5"
                            >
                                <div className={`rounded-xl p-4 text-center ${result.prediction === 1
                                    ? "bg-rose-50 dark:bg-rose-950"
                                    : "bg-emerald-50 dark:bg-emerald-950"
                                    }`}>
                                    {result.prediction === 1 ? (
                                        <AlertTriangle
                                            size={38}
                                            className="mx-auto text-rose-600 dark:text-rose-300"
                                        />
                                    ) : (
                                        <ShieldCheck
                                            size={38}
                                            className="mx-auto text-emerald-600 dark:text-emerald-300"
                                        />
                                    )}

                                    <h3 className={`mt-3 text-xl font-extrabold ${result.prediction === 1
                                        ? "text-rose-700 dark:text-rose-300"
                                        : "text-emerald-700 dark:text-emerald-300"
                                        }`}>
                                        {result.transaction_status}
                                    </h3>
                                </div>

                                <div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-slate-600 dark:text-slate-300">
                                            Fraud Probability
                                        </span>
                                        <span className="font-bold text-slate-900 dark:text-white">
                                            {result.fraud_probability}%
                                        </span>
                                    </div>

                                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${result.fraud_probability}%`,
                                            }}
                                            transition={{ duration: 0.8 }}
                                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-rose-500"
                                        />
                                    </div>
                                </div>

                                <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Risk Classification
                                    </p>

                                    <p className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                                        {result.risk_level} Risk
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {error && (
                            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 dark:bg-rose-950 p-4 text-sm text-rose-700 dark:text-rose-300">
                                {error}
                            </div>
                        )}

                    </div>

                    <div className="rounded-2xl border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950 p-5">
                        <h3 className="font-bold text-blue-900 dark:text-blue-200">
                            How it works
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-blue-800 dark:text-blue-100">
                            FraudShield processes transaction features using a trained
                            machine learning model to estimate the probability of fraud.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default FraudDetection;