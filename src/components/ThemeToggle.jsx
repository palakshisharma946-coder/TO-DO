import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle, showLabel = false }) {
  const isDark = theme === 'dark'

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        className="flex w-full items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/[0.14] dark:hover:bg-white/[0.07]"
      >
        <span className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-amber-500 shadow-xs ring-1 ring-slate-200/70 transition-colors dark:bg-slate-800 dark:text-indigo-300 dark:ring-white/10">
            {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </span>
          <span>{isDark ? 'Dark mode' : 'Light mode'}</span>
        </span>
        <span
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
            isDark ? 'bg-indigo-500' : 'bg-slate-300'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${
              isDark ? 'translate-x-[18px]' : 'translate-x-[3px]'
            }`}
          />
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-white/[0.08] dark:bg-[#161a24] dark:text-slate-300 dark:hover:border-white/[0.15] dark:hover:bg-[#1e2330] dark:hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}

