import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Calendar, Flag, X } from 'lucide-react'
import { PRIORITIES, getLocalDateString } from '../utils/taskHelpers'

const PRIORITY_OPTIONS = ['high', 'medium', 'low']

export default function TaskModal({ editingTask, onClose, onSave }) {
  const [title, setTitle] = useState(editingTask?.title ?? '')
  const [priority, setPriority] = useState(editingTask?.priority ?? 'medium')
  const [dueDate, setDueDate] = useState(
    editingTask ? editingTask.dueDate || '' : getLocalDateString(0),
  )
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 40)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = title.trim()

    if (!trimmed) {
      setError('Please enter a task title before saving.')
      inputRef.current?.focus()
      return
    }

    onSave({
      title: trimmed,
      priority,
      dueDate,
    })
  }

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[3px] dark:bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="animate-modal-in w-full max-w-md rounded-2xl border border-slate-200/80 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#141824]">
        {/* Modal header */}
        <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-4 dark:border-white/[0.07]">
          <div>
            <h2
              id="task-modal-title"
              className="text-base font-semibold text-slate-900 dark:text-white"
            >
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {editingTask
                ? 'Update the task details below.'
                : 'Add a title, choose priority, and set a due date.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-white/[0.07] dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5" noValidate>
          {/* Task title */}
          <div>
            <label
              htmlFor="task-title-input"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Task Title <span className="text-rose-500">*</span>
            </label>
            <input
              ref={inputRef}
              id="task-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (error) setError('')
              }}
              placeholder="e.g., Prepare sprint demo slides"
              maxLength={120}
              className={`h-10.5 w-full rounded-xl border bg-slate-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:ring-3 focus:outline-none dark:bg-[#0e111a] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-[#10141f] ${
                error
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15 dark:border-rose-500/70'
                  : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/15 dark:border-white/[0.1] dark:focus:border-indigo-400'
              }`}
            />
            {error && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {error}
              </p>
            )}
          </div>

          {/* Priority segmented picker */}
          <div>
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              <Flag className="h-3.5 w-3.5 text-slate-400" />
              Priority
            </span>
            <div className="grid grid-cols-3 gap-2">
              {PRIORITY_OPTIONS.map((option) => {
                const config = PRIORITIES[option]
                const isSelected = priority === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPriority(option)}
                    aria-pressed={isSelected}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? `${config.badgeClass} border-transparent ring-2`
                        : 'border-slate-200/80 bg-white text-slate-600 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#0e111a] dark:text-slate-400 dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${config.dotClass}`} />
                    {config.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Due date */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="task-date-input"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                Due Date
              </label>
              {dueDate && (
                <button
                  type="button"
                  onClick={() => setDueDate('')}
                  className="text-[11px] font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Clear date
                </button>
              )}
            </div>
            <input
              id="task-date-input"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-10.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:ring-3 focus:ring-indigo-500/15 focus:outline-none dark:border-white/[0.1] dark:bg-[#0e111a] dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:bg-[#10141f] dark:[color-scheme:dark]"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-200/70 pt-4 dark:border-white/[0.07]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/[0.1] dark:bg-transparent dark:text-slate-300 dark:hover:bg-white/[0.05]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
            >
              {editingTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
