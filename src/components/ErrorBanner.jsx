import { AlertTriangle, RotateCw, X } from 'lucide-react';

export default function ErrorBanner({ message, onRetry, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="glass-card animate-fade-slide-up flex flex-wrap items-center justify-between gap-3 rounded-2xl border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-900 dark:border-rose-400/30 dark:bg-rose-950/40 dark:text-rose-100"
    >
      <div className="flex items-center gap-2.5">
        <AlertTriangle size={18} className="shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
        <span>{message}</span>
      </div>

      <div className="flex items-center gap-2">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700"
          >
            <RotateCw size={13} aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss alert"
            className="rounded-xl p-1.5 text-rose-700 transition hover:bg-rose-500/15 dark:text-rose-300"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
