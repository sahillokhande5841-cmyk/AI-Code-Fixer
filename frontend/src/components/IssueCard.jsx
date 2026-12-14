import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const SEVERITY_STYLES = {
  error: {
    badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    icon: AlertCircle,
    label: 'Error',
  },
  warning: {
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    icon: AlertTriangle,
    label: 'Warning',
  },
  info: {
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    icon: Info,
    label: 'Info',
  },
};

export default function IssueCard({ issue }) {
  const style = SEVERITY_STYLES[issue.severity] || SEVERITY_STYLES.info;
  const Icon = style.icon;

  return (
    <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${style.badge}`}
          >
            <Icon className="w-3 h-3" />
            <span>{style.label}</span>
          </span>
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
            Line {issue.line}
          </span>
        </div>
      </div>

      <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {issue.title}
      </h3>

      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {issue.explanation}
      </p>
    </div>
  );
}
