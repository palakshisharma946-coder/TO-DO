import {
  CheckCircle2,
  CircleDashed,
  Flame,
  LayoutGrid,
  Plus,
  Sparkles,
  X,
} from 'lucide-react'
import { FILTERS } from '../utils/taskHelpers'
import ThemeToggle from './ThemeToggle'

const FILTER_ICONS = {
  all: LayoutGrid,
  pending: CircleDashed,
  completed: CheckCircle2,
  high: Flame,
}

export default function Sidebar({
  activeFilter,
  onSelectFilter,
  counts,
  progress,
  theme,
  onToggleTheme,
  onAddClick,
  isOpen,
  onClose,
}) {
  const handleNavClick = (filterId) => {
    onSelectFilter(filterId)
    onClose()
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white transition-transform duration-250 ease-out dark:border-white/[0.08] dark:bg-[#11141d] lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200/70 px-5 dark:border-white/[0.06]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/25">
              <Sparkles className="h-[18px] w-[18px]" />
            </div>
            <div>
              <p className="text-[15px] font-semibold leading-tight tracking-tight text-slate-900 dark:text-white">
                SmartTodo
              </p>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Focus Workspace
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Create button */}
        <div className="px-4 pt-5 pb-2">
          <button
            type="button"
            onClick={() => {
              onAddClick()
              onClose()
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span>New Task</span>
          </button>
        </div>

        {/* Filter navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Task filters">
          <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Views
          </p>
          <ul className="space-y-1">
            {FILTERS.map((item) => {
              const Icon = FILTER_ICONS[item.id]
              const isActive = activeFilter === item.id
              const count = counts[item.id] ?? 0
              const isHigh = item.id === 'high'

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-[18px] w-[18px] transition-colors ${
                          isActive
                            ? 'text-indigo-600 dark:text-indigo-400'
                            : isHigh
                              ? 'text-rose-500/80 group-hover:text-rose-600 dark:text-rose-400/80'
                              : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`tabular-nums rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-indigo-600/12 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-200'
                          : isHigh && count > 0
                            ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300'
                            : 'bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer progress summary & theme switch */}
        <div className="space-y-3 border-t border-slate-200/70 p-4 dark:border-white/[0.06]">
          <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Overall Progress
              </span>
              <span className="tabular-nums text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {progress}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-500 ease-out dark:bg-indigo-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              {counts.total === 0
                ? 'Add a task to track progress'
                : `${counts.completed} of ${counts.total} completed`}
            </p>
          </div>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} showLabel />
        </div>
      </aside>
    </>
  )
}

