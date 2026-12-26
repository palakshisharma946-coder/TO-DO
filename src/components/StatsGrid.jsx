import { CheckCircle2, Clock, ListTodo, TrendingUp } from 'lucide-react'

function ProgressRing({ progress }) {
  const size = 44
  const strokeWidth = 4.5
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <svg
      width={size}
      height={size}
      className="shrink-0 -rotate-90"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        className="text-slate-200/80 dark:text-white/[0.08]"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="text-indigo-600 transition-[stroke-dashoffset] duration-500 ease-out dark:text-indigo-400"
      />
    </svg>
  )
}

export default function StatsGrid({ total, completed, pending, progress }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: total,
      helper: total === 1 ? 'task tracked' : 'tasks tracked',
      icon: ListTodo,
      iconClass:
        'bg-slate-100 text-slate-700 dark:bg-white/[0.07] dark:text-slate-200',
    },
    {
      label: 'Completed',
      value: completed,
      helper: completed === 1 ? 'finished item' : 'finished items',
      icon: CheckCircle2,
      iconClass:
        'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    },
    {
      label: 'Pending',
      value: pending,
      helper: pending === 0 && total > 0 ? 'all caught up' : 'remaining today',
      icon: Clock,
      iconClass:
        'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
    },
  ]

  return (
    <section
      aria-label="Task summary"
      className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-slate-300/90 dark:border-white/[0.07] dark:bg-[#131722] dark:shadow-none dark:hover:border-white/[0.12] sm:p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-[13px]">
                {card.label}
              </p>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${card.iconClass}`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
            </div>
            <p className="tabular-nums mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {card.value}
            </p>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">
              {card.helper}
            </p>
          </div>
        )
      })}

      {/* Progress percentage card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-slate-300/90 dark:border-white/[0.07] dark:bg-[#131722] dark:shadow-none dark:hover:border-white/[0.12] sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-[13px]">
              Progress
            </p>
            <p className="tabular-nums mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {progress}%
            </p>
          </div>
          <div className="relative flex h-11 w-11 items-center justify-center">
            <ProgressRing progress={progress} />
            <TrendingUp className="absolute h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-500 ease-out dark:bg-indigo-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  )
}

