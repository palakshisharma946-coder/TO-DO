import { useEffect, useState } from 'react'
import { Calendar, Check, Pencil, Trash2 } from 'lucide-react'
import { PRIORITIES, getDueDateMeta } from '../utils/taskHelpers'

const BURST_ANGLES = [0, 60, 120, 180, 240, 300]

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const [justCompleted, setJustCompleted] = useState(false)

  useEffect(() => {
    if (!justCompleted) return
    const timer = setTimeout(() => setJustCompleted(false), 620)
    return () => clearTimeout(timer)
  }, [justCompleted])

  const priority = PRIORITIES[task.priority] ?? PRIORITIES.medium
  const dueMeta = getDueDateMeta(task.dueDate, task.completed)

  const handleToggle = () => {
    if (!task.completed) {
      setJustCompleted(true)
    } else {
      setJustCompleted(false)
    }
    onToggle(task.id)
  }

  const dueColorClass = !dueMeta
    ? ''
    : dueMeta.status === 'overdue'
      ? 'bg-rose-50 text-rose-700 ring-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:ring-rose-500/25'
      : dueMeta.status === 'today'
        ? 'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-500/12 dark:text-amber-300 dark:ring-amber-500/25'
        : dueMeta.status === 'done'
          ? 'bg-slate-100/80 text-slate-400 ring-slate-200/70 dark:bg-white/[0.04] dark:text-slate-500 dark:ring-white/[0.06]'
          : 'bg-slate-50 text-slate-600 ring-slate-200/80 dark:bg-white/[0.05] dark:text-slate-300 dark:ring-white/[0.08]'

  return (
    <article
      className={`animate-card-enter group relative flex items-start gap-3.5 rounded-2xl border border-l-[3px] border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-slate-300/90 hover:shadow-[0_6px_18px_-10px_rgba(15,23,42,0.12)] dark:border-white/[0.07] dark:bg-[#131722] dark:shadow-none dark:hover:border-white/[0.13] dark:hover:bg-[#161b28] sm:items-center sm:p-4.5 ${
        task.completed
          ? 'border-l-emerald-500/70 bg-slate-50/70 dark:border-l-emerald-500/60 dark:bg-[#10131c]'
          : priority.accentBorder
      } ${justCompleted ? 'animate-complete-glow' : ''}`}
    >
      {/* Animated completion checkbox */}
      <div className="relative mt-0.5 flex shrink-0 items-center justify-center sm:mt-0">
        {justCompleted && (
          <>
            <span
              className="animate-ring-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-emerald-500/70"
              aria-hidden="true"
            />
            {BURST_ANGLES.map((angle) => (
              <span
                key={angle}
                className="animate-burst-dot pointer-events-none absolute top-1/2 left-1/2 h-1.5 w-1.5 rounded-full bg-emerald-400"
                style={{ '--angle': `${angle}deg` }}
                aria-hidden="true"
              />
            ))}
          </>
        )}

        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          className={`relative z-10 flex h-5.5 w-5.5 items-center justify-center rounded-full border-2 transition-all duration-200 focus:ring-3 focus:ring-indigo-500/20 focus:outline-none ${
            task.completed
              ? 'border-emerald-500 bg-emerald-500 text-white shadow-xs shadow-emerald-500/30 dark:border-emerald-500 dark:bg-emerald-500'
              : 'border-slate-300 bg-white text-transparent hover:border-indigo-500 hover:bg-indigo-50/60 dark:border-slate-600 dark:bg-transparent dark:hover:border-indigo-400 dark:hover:bg-indigo-500/10'
          } ${justCompleted ? 'animate-check-pop' : ''}`}
        >
          <Check
            className={`h-3.5 w-3.5 stroke-[3] transition-all duration-200 ${
              task.completed ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          />
        </button>
      </div>

      {/* Task content */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3
            onClick={handleToggle}
            className={`cursor-pointer break-words text-[15px] font-medium leading-snug transition-colors select-none ${
              task.completed
                ? 'text-slate-400 dark:text-slate-500'
                : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            <span className={`task-title-line ${task.completed ? 'is-completed' : ''}`}>
              {task.title}
            </span>
          </h3>
        </div>

        {/* Metadata badges */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
              task.completed
                ? 'bg-slate-100/80 text-slate-400 ring-slate-200/70 dark:bg-white/[0.04] dark:text-slate-500 dark:ring-white/[0.06]'
                : priority.badgeClass
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                task.completed ? 'bg-slate-400 dark:bg-slate-600' : priority.dotClass
              }`}
            />
            {priority.label}
          </span>

          {dueMeta && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${dueColorClass}`}
            >
              <Calendar className="h-3 w-3" />
              {dueMeta.label}
            </span>
          )}

          {task.completed && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              Done
            </span>
          )}
        </div>
      </div>

      {/* Actions (always visible on mobile, subtle hover reveal on desktop) */}
      <div className="flex shrink-0 items-center gap-1 sm:opacity-75 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
          title="Edit task"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-500 dark:hover:bg-white/[0.07] dark:hover:text-indigo-400"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
          title="Delete task"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-500/12 dark:hover:text-rose-400"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  )
}

