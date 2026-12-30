import { motion } from "framer-motion";
import { Award, Target, Activity, ShieldCheck } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const metrics = [
  { title: "Precision", value: "100%", description: "Fraud predictions that were correct", icon: Target, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-950" },
  { title: "Recall", value: "70%", description: "Actual fraud cases detected", icon: ShieldCheck, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950" },
  { title: "F1 Score", value: "82.35%", description: "Balance between precision and recall", icon: Activity, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-950" },
  { title: "ROC-AUC", value: "94.65%", description: "Ability to distinguish both classes", icon: Award, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950" },
];

const comparisonData = [
  { metric: "Precision", randomForest: 100, xgboost: 100 },
  { metric: "Recall", randomForest: 70, xgboost: 80 },
  { metric: "F1 Score", randomForest: 82.35, xgboost: 88.89 },
  { metric: "ROC-AUC", randomForest: 94.65, xgboost: 97.65 },
  { metric: "PR-AUC", randomForest: 90.04, xgboost: 86.18 },
];

function ModelPerformance() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Model insights</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Model Performance</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Evaluation metrics and comparison of trained fraud detection models.</p>
      </div>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5 dark:border-emerald-900 dark:bg-emerald-950/60">
        <div className="flex items-start gap-3">
          <Award size={26} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Selected Machine Learning Model</p>
            <h2 className="mt-0.5 text-lg font-bold text-emerald-900 dark:text-emerald-100 sm:text-xl">Tuned Random Forest</h2>
            <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">Selected based on the highest PR-AUC of 0.900418</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.article key={metric.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{metric.title}</p>
                <div className={`rounded-xl p-3 ${metric.bg}`}><Icon size={21} className={metric.color} aria-hidden="true" /></div>
              </div>
              <h2 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white">{metric.value}</h2>
              <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{metric.description}</p>
            </motion.article>
          );
        })}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Model Comparison</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tuned Random Forest compared with Tuned XGBoost.</p>
        <div className="mt-5 h-72 min-w-0 sm:mt-6 sm:h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 16, right: 8, left: -18, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#64748B" opacity={0.2} />
              <XAxis dataKey="metric" tick={{ fontSize: 11, fill: "#64748B" }} interval={0} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748B" }} width={38} />
              <Tooltip formatter={(value) => `${value}%`} contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "10px", color: "#f8fafc" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="randomForest" name="Tuned Random Forest" fill="#2563EB" radius={[6, 6, 0, 0]} />
              <Bar dataKey="xgboost" name="Tuned XGBoost" fill="#7c3aed" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/50 sm:p-5">
        <h3 className="font-bold text-blue-900 dark:text-blue-200">Evaluation Insights</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-blue-800 dark:text-blue-100">
          <li>Random Forest achieved the highest PR-AUC: 90.04%.</li>
          <li>Both models achieved 100% precision on the evaluated test set.</li>
          <li>XGBoost achieved higher recall and F1-score.</li>
          <li>Random Forest was selected based on PR-AUC.</li>
        </ul>
      </section>
      <p className="text-xs text-slate-500 dark:text-slate-400">Metrics are from the model evaluation results generated in Google Colab.</p>
    </div>
  );
}

export default ModelPerformance;
