import { ClipboardList, Plus, RotateCcw, SearchX } from 'lucide-react'
import TaskCard from './TaskCard'

export default function TaskList({
  tasks,
  totalTaskCount,
  hasActiveFilters,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  onAddClick,
  onResetFilters,
}) {
  // Completely empty workspace (no tasks created yet)
  if (totalTaskCount === 0) {
    return (
      <div className="animate-fade-in flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/90 bg-white/70 px-6 py-16 text-center dark:border-white/[0.1] dark:bg-[#131722]/60">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 dark:bg-indigo-500/12 dark:text-indigo-400 dark:ring-indigo-500/20">
          <ClipboardList className="h-7 w-7" />
        </div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Your task list is empty
        </h2>
        <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">
          Start organizing your day by adding a task with a priority level and due date.
        </p>
        <button
          type="button"
          onClick={onAddClick}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>Create your first task</span>
        </button>
      </div>
    )
  }

  // Filter or search returned zero results
  if (tasks.length === 0) {
    return (
      <div className="animate-fade-in flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/90 bg-white/70 px-6 py-14 text-center dark:border-white/[0.1] dark:bg-[#131722]/60">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">
          <SearchX className="h-6 w-6" />
        </div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          No matching tasks
        </h2>
        <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">
          No tasks matched your current filter or search term. Try clearing them to see all
          your tasks.
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.1] dark:bg-[#191f2e] dark:text-slate-200 dark:hover:bg-[#22293c]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-3" role="list" aria-label="Tasks">
      {tasks.map((task) => (
        <div key={task.id} role="listitem">
          <TaskCard
            task={task}
            onToggle={onToggleTask}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        </div>
      ))}
    </div>
  )
}

