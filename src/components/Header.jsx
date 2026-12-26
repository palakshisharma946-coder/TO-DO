import { Menu, Plus, Search, X } from 'lucide-react'
import { FILTERS, getFormattedToday } from '../utils/taskHelpers'
import ThemeToggle from './ThemeToggle'

export default function Header({
  activeFilter,
  searchQuery,
  onSearchChange,
  onOpenSidebar,
  onAddClick,
  theme,
  onToggleTheme,
}) {
  const currentFilter = FILTERS.find((item) => item.id === activeFilter) ?? FILTERS[0]
  const todayLabel = getFormattedToday()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-white/[0.08] dark:bg-[#0b0d12]/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Left: menu button + view heading */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenSidebar}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#161a24] dark:text-slate-200 dark:hover:bg-[#1e2330] lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                {currentFilter.label}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">{todayLabel}</p>
            </div>
          </div>

          {/* Mobile compact actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={onAddClick}
              aria-label="Add new task"
              className="flex h-9 items-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Task</span>
            </button>
          </div>
        </div>

        {/* Right: search bar + desktop actions */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 lg:w-72 lg:flex-none xl:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tasks by title..."
              aria-label="Search tasks by title"
              className="h-9.5 w-full rounded-xl border border-slate-200/80 bg-slate-50/80 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:ring-3 focus:ring-indigo-500/15 focus:outline-none dark:border-white/[0.08] dark:bg-[#141822] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-[#171c28] dark:focus:ring-indigo-400/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-white/10 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={onAddClick}
              className="flex h-9.5 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Task</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

