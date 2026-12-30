import { motion } from "framer-motion";
import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { useTheme } from "../context/useTheme";

const themes = [
  { id: "light", name: "Light", description: "A bright interface for daytime use.", icon: Sun, preview: "bg-white", accent: "bg-blue-500" },
  { id: "dark", name: "Dark", description: "A darker interface for low-light spaces.", icon: Moon, preview: "bg-slate-900", accent: "bg-blue-400" },
  { id: "system", name: "System", description: "Match your device's appearance setting.", icon: Monitor, preview: "bg-gradient-to-r from-white to-slate-900", accent: "bg-violet-500" },
];

function Settings() {
  const { theme, setTheme } = useTheme();
  const selected = themes.find((item) => item.id === theme);

  return (
    <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
      <div>
        <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Preferences</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Settings</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">Personalize how FraudShield looks across your devices.</p>
      </div>

      <motion.section aria-labelledby="appearance-heading" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-950"><Palette className="text-blue-700 dark:text-blue-300" size={22} aria-hidden="true" /></div>
            <div>
              <h2 id="appearance-heading" className="text-lg font-bold text-slate-900 dark:text-white">Appearance</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Choose a theme for the dashboard.</p>
            </div>
          </div>
          <p aria-live="polite" className="text-sm text-slate-500 dark:text-slate-400">Current theme: <span className="font-semibold text-slate-800 dark:text-slate-200">{selected?.name}</span></p>
        </div>

        <div role="group" aria-label="Appearance theme" className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {themes.map((item) => {
            const Icon = item.icon;
            const isSelected = theme === item.id;
            return (
              <button key={item.id} type="button" aria-pressed={isSelected} onClick={() => setTheme(item.id)} className={`group rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 sm:p-5 ${isSelected ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600 dark:border-blue-400 dark:bg-blue-950/40 dark:ring-blue-400" : "border-slate-200 bg-white hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"}`}>
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${isSelected ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"}`}><Icon size={20} aria-hidden="true" /></div>
                  {isSelected && <Check size={19} className="text-blue-700 dark:text-blue-300" aria-hidden="true" />}
                </div>
                <div className={`mt-5 h-12 overflow-hidden rounded-lg border border-slate-200 p-2 dark:border-slate-700 ${item.preview}`} aria-hidden="true">
                  <div className="flex h-full items-end gap-1.5"><span className={`h-5 w-1/3 rounded-t ${item.accent}`} /><span className="h-3 w-1/4 rounded-t bg-slate-300/80 dark:bg-slate-600" /><span className="h-4 w-1/4 rounded-t bg-slate-200/90 dark:bg-slate-700" /></div>
                </div>
                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{item.description}</p>
              </button>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}

export default Settings;
