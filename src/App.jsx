import { useEffect, useState } from 'react'
import FilterBar from './components/FilterBar'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import StatsGrid from './components/StatsGrid'
import TaskList from './components/TaskList'
import TaskModal from './components/TaskModal'
import Toast from './components/Toast'
import {
  PRIORITIES,
  STORAGE_KEY,
  THEME_KEY,
  createStarterTasks,
} from './utils/taskHelpers'

function loadInitialTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) {
      return createStarterTasks()
    }
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadInitialTasks)
  const [theme, setTheme] = useState(loadInitialTheme)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [toast, setToast] = useState(null)

  // Save tasks whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Ignore storage quota errors silently
    }
  }, [tasks])

  // Apply & save theme whenever it changes
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Ignore storage errors silently
    }
  }, [theme])

  // Auto-hide toast notifications
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), toast.onUndo ? 4500 : 2600)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = (message, type = 'success', onUndo = null) => {
    setToast({ id: Date.now(), message, type, onUndo })
  }

  // --- CRUD handlers ---

  // CREATE or UPDATE task
  const handleSaveTask = ({ title, priority, dueDate }) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id ? { ...task, title, priority, dueDate } : task,
        ),
      )
      showToast('Task updated')
    } else {
      const newTask = {
        id: crypto.randomUUID(),
        title,
        priority,
        dueDate,
        completed: false,
        createdAt: Date.now(),
      }
      setTasks((prev) => [newTask, ...prev])
      showToast('Task added')
    }

    setIsModalOpen(false)
    setEditingTask(null)
  }

  // UPDATE (toggle completion)
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  // DELETE (with quick undo support)
  const handleDeleteTask = (id) => {
    const deletedIndex = tasks.findIndex((task) => task.id === id)
    if (deletedIndex === -1) return
    const deletedTask = tasks[deletedIndex]

    setTasks((prev) => prev.filter((task) => task.id !== id))
    showToast('Task deleted', 'info', () => {
      setTasks((prev) => {
        if (prev.some((task) => task.id === deletedTask.id)) return prev
        const restored = [...prev]
        restored.splice(Math.min(deletedIndex, restored.length), 0, deletedTask)
        return restored
      })
      setToast(null)
    })
  }

  // DELETE all completed tasks
  const handleClearCompleted = () => {
    const removedCount = tasks.filter((task) => task.completed).length
    if (removedCount === 0) return
    setTasks((prev) => prev.filter((task) => !task.completed))
    showToast(`Cleared ${removedCount} completed ${removedCount === 1 ? 'task' : 'tasks'}`, 'info')
  }

  const handleOpenAddModal = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleResetFilters = () => {
    setActiveFilter('all')
    setSearchQuery('')
  }

  // --- Derived dashboard stats ---
  const totalCount = tasks.length
  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = totalCount - completedCount
  const highPriorityCount = tasks.filter(
    (task) => task.priority === 'high' && !task.completed,
  ).length
  const highPriorityAllCount = tasks.filter((task) => task.priority === 'high').length
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  const counts = {
    total: totalCount,
    all: totalCount,
    pending: pendingCount,
    completed: completedCount,
    high: highPriorityAllCount,
    highPending: highPriorityCount,
  }

  // --- Filter, search & sort ---
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredTasks = tasks
    .filter((task) => {
      if (activeFilter === 'pending') return !task.completed
      if (activeFilter === 'completed') return task.completed
      if (activeFilter === 'high') return task.priority === 'high'
      return true
    })
    .filter((task) =>
      normalizedQuery ? task.title.toLowerCase().includes(normalizedQuery) : true,
    )
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const orderDiff =
          (PRIORITIES[a.priority]?.order ?? 99) - (PRIORITIES[b.priority]?.order ?? 99)
        if (orderDiff !== 0) return orderDiff
        return b.createdAt - a.createdAt
      }
      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return a.dueDate.localeCompare(b.dueDate)
      }
      return b.createdAt - a.createdAt
    })

  const hasActiveFilters = activeFilter !== 'all' || normalizedQuery.length > 0

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#0b0d12] dark:text-slate-100">
      <Sidebar
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
        counts={counts}
        progress={progress}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onAddClick={handleOpenAddModal}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeFilter={activeFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onAddClick={handleOpenAddModal}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <StatsGrid
            total={totalCount}
            completed={completedCount}
            pending={pendingCount}
            progress={progress}
          />

          <section aria-label="Task list" className="space-y-4">
            <FilterBar
              activeFilter={activeFilter}
              onSelectFilter={setActiveFilter}
              counts={counts}
              visibleCount={filteredTasks.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              completedCount={completedCount}
              onClearCompleted={handleClearCompleted}
            />

            <TaskList
              tasks={filteredTasks}
              totalTaskCount={totalCount}
              hasActiveFilters={hasActiveFilters}
              onToggleTask={handleToggleTask}
              onEditTask={handleOpenEditModal}
              onDeleteTask={handleDeleteTask}
              onAddClick={handleOpenAddModal}
              onResetFilters={handleResetFilters}
            />
          </section>
        </main>
      </div>

      {isModalOpen && (
        <TaskModal
          key={editingTask?.id ?? 'new'}
          editingTask={editingTask}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
