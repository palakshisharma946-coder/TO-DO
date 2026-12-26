## 🚀 Live Demo
[Open the app] https://toooooooo.netlify.app/
# SmartTodo

A modern, minimal productivity dashboard for managing daily tasks, built with **React**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**.

## Features

- **Dashboard Overview** — Live summary cards for Total, Completed, and Pending tasks plus an animated Progress percentage ring and bar.
- **Full Task Management (CRUD)** — Create, edit, complete, and delete tasks with instant visual feedback and quick **Undo** on delete.
- **Priority & Due Dates** — Tag tasks as **High**, **Medium**, or **Low** priority and assign due dates with automatic *Today*, *Tomorrow*, and *Overdue* indicators.
- **Filters & Sorting** — Switch between **All**, **Pending**, **Completed**, and **High Priority** views from the sidebar or filter pills, and sort by Newest, Due Date, or Priority.
- **Instant Search** — Search tasks by title with a one-click clear button.
- **Completion Animation** — Pop, ring ripple, burst particles, card glow, and animated strikethrough when completing a task.
- **Light & Dark Mode** — Smooth class-based theme toggle synced with `localStorage` and system preference on first visit.
- **Persistent Storage** — Tasks and theme preference are automatically saved in `localStorage`.
- **Responsive Design** — Collapsible mobile drawer sidebar and touch-friendly controls for phones, tablets, and desktops.
- **Validation & Empty States** — Blocks empty/whitespace-only task titles and displays helpful empty states when no tasks exist or no results match.

## Tech Stack

- **React 19** (`useState`, `useEffect`)
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**

## Project Structure

```text
smart-todo/
├── index.html
├── vite.config.js
└── src/
    ├── index.css                  # Tailwind v4 setup, dark variant, animations
    ├── main.jsx                   # React entry point
    ├── App.jsx                    # State, CRUD handlers, LocalStorage sync
    ├── utils/
    │   └── taskHelpers.js         # Priority styles, date helpers, starter tasks
    └── components/
        ├── Sidebar.jsx            # Navigation filters, progress card, theme toggle
        ├── Header.jsx             # View title, search input, Add Task trigger
        ├── StatsGrid.jsx          # Total, Completed, Pending & Progress ring cards
        ├── FilterBar.jsx          # Quick filter pills, sort select, Clear Done
        ├── TaskList.jsx           # Task list & empty/no-match states
        ├── TaskCard.jsx           # Task card with completion animation & actions
        ├── TaskModal.jsx          # Reusable Add/Edit modal with validation
        ├── ThemeToggle.jsx        # Light / dark mode toggle button
        └── Toast.jsx              # Notification toast with Undo button
```

## Getting Started

```bash
cd smart-todo
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint the code:

```bash
npm run lint
```

## How the CRUD Logic Works

All tasks are stored in React state (`tasks`) inside `src/App.jsx` and synced to `localStorage` whenever `tasks` changes.

- **Create** — Submitting the modal calls `handleSaveTask` with no `editingTask`. A new task object (`id`, `title`, `priority`, `dueDate`, `completed`, `createdAt`) is placed at the top of the array.
- **Read** — Tasks are filtered by the active view and search term, sorted by the selected rule, and displayed through `TaskList` and `TaskCard`.
- **Update** — Editing a task replaces the matching task in state using `.map()`. Clicking the circular checkbox calls `handleToggleTask`, which flips `completed` between `true` and `false`.
- **Delete** — Clicking delete calls `handleDeleteTask`, which removes the task with `.filter()` and shows an **Undo** toast to restore it if needed.
