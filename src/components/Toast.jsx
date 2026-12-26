import { CheckCircle2, Info, RotateCcw, X } from 'lucide-react'

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-900 px-4 py-2.5 text-sm text-white shadow-lg shadow-slate-900/20 dark:border-white/[0.12] dark:bg-[#1d2333] sm:right-6 sm:bottom-6"
    >
      {toast.type === 'success' ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
      ) : (
        <Info className="h-4 w-4 shrink-0 text-indigo-400" />
      )}
      <span className="font-medium">{toast.message}</span>

      {toast.onUndo && (
        <button
          type="button"
          onClick={toast.onUndo}
          className="ml-1 inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-white/20"
        >
          <RotateCcw className="h-3 w-3" />
          Undo
        </button>
      )}

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-0.5 rounded-md p-0.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

