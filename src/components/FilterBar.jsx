import { ArrowUpDown, Trash2 } from 'lucide-react'
import { FILTERS } from '../utils/taskHelpers'

export default function FilterBar({
  activeFilter,
  onSelectFilter,
  counts,
  visibleCount,
  sortBy,
  onSortChange,
  completedCount,
  onClearCompleted,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Quick filter pills */}
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Filter tasks"
      >
        {FILTERS.map((item) => {
          const isActive = activeFilter === item.id
          const count = counts[item.id] ?? 0
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectFilter(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-indigo-500 dark:bg-indigo-500 dark:text-white'
                  : 'border-slate-200/80 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:bg-[#131722] dark:text-slate-400 dark:hover:border-white/[0.15] dark:hover:text-slate-100'
              }`}
            >
              <span>{item.label === 'All Tasks' ? 'All' : item.label}</span>
              <span
                className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-500 dark:bg-white/[0.07] dark:text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Right controls: result count, sort selector, clear completed */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="tabular-nums mr-1 text-xs text-slate-500 dark:text-slate-400">
          {visibleCount} {visibleCount === 1 ? 'task' : 'tasks'}
        </span>

        <label className="relative inline-flex items-center">
          <ArrowUpDown
            className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort tasks"
            className="h-8 appearance-none rounded-lg border border-slate-200/80 bg-white pr-7 pl-7.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none dark:border-white/[0.08] dark:bg-[#131722] dark:text-slate-200 dark:hover:border-white/[0.15]"
          >
            <option value="newest">Newest first</option>
            <option value="dueDate">Due date</option>
            <option value="priority">Priority</option>
          </select>
          <span
            className="pointer-events-none absolute right-2.5 text-[10px] text-slate-400"
            aria-hidden="true"
          >
            ▾
          </span>
        </label>

        {completedCount > 0 && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-white/[0.08] dark:bg-[#131722] dark:text-slate-400 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear done</span>
          </button>
        )}
      </div>
    </div>
  )
}

