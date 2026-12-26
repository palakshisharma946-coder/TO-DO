export const STORAGE_KEY = 'smart_todo_tasks_v1'
export const THEME_KEY = 'smart_todo_theme_v1'

export const PRIORITIES = {
  high: {
    label: 'High',
    order: 0,
    badgeClass:
      'bg-rose-50 text-rose-700 ring-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:ring-rose-500/25',
    dotClass: 'bg-rose-500 dark:bg-rose-400',
    accentBorder: 'border-l-rose-500',
  },
  medium: {
    label: 'Medium',
    order: 1,
    badgeClass:
      'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-500/12 dark:text-amber-300 dark:ring-amber-500/25',
    dotClass: 'bg-amber-500 dark:bg-amber-400',
    accentBorder: 'border-l-amber-500',
  },
  low: {
    label: 'Low',
    order: 2,
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-300 dark:ring-emerald-500/25',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400',
    accentBorder: 'border-l-emerald-500',
  },
}

export const FILTERS = [
  { id: 'all', label: 'All Tasks', description: 'Every task across your workspace' },
  { id: 'pending', label: 'Pending', description: 'Active tasks waiting for your focus' },
  { id: 'completed', label: 'Completed', description: 'Finished tasks you can review anytime' },
  { id: 'high', label: 'High Priority', description: 'Urgent items that matter most right now' },
]

/**
 * Returns today's date in YYYY-MM-DD using the user's local timezone.
 */
export function getLocalDateString(offsetDays = 0) {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + offsetDays)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Parses a YYYY-MM-DD string as a local Date object to prevent UTC shift issues.
 */
function parseLocalDate(dateString) {
  if (!dateString) return null
  const [year, month, day] = dateString.split('-').map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

/**
 * Formats a due date string into a friendly label + status for styling.
 */
export function getDueDateMeta(dateString, isCompleted = false) {
  const due = parseLocalDate(dateString)
  if (!due) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24))
  const formatted = due.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  if (isCompleted) {
    return { label: formatted, status: 'done' }
  }
  if (diffDays < 0) {
    return {
      label: diffDays === -1 ? 'Yesterday' : `${formatted} · Overdue`,
      status: 'overdue',
    }
  }
  if (diffDays === 0) {
    return { label: 'Today', status: 'today' }
  }
  if (diffDays === 1) {
    return { label: 'Tomorrow', status: 'upcoming' }
  }
  return { label: formatted, status: 'upcoming' }
}

export function getFormattedToday() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export function createStarterTasks() {
  const now = Date.now()
  return [
    {
      id: crypto.randomUUID(),
      title: 'Finalize quarterly product roadmap',
      priority: 'high',
      dueDate: getLocalDateString(0),
      completed: false,
      createdAt: now - 1000 * 60 * 60 * 3,
    },
    {
      id: crypto.randomUUID(),
      title: 'Review design handoff notes for mobile header',
      priority: 'medium',
      dueDate: getLocalDateString(1),
      completed: false,
      createdAt: now - 1000 * 60 * 60 * 6,
    },
    {
      id: crypto.randomUUID(),
      title: 'Organize team sync agenda and action items',
      priority: 'low',
      dueDate: getLocalDateString(3),
      completed: false,
      createdAt: now - 1000 * 60 * 60 * 12,
    },
    {
      id: crypto.randomUUID(),
      title: 'Set up Tailwind CSS v4 and dashboard theme tokens',
      priority: 'medium',
      dueDate: getLocalDateString(-1),
      completed: true,
      createdAt: now - 1000 * 60 * 60 * 24,
    },
  ]
}

