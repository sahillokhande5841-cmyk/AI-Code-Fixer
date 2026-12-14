import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const SEVERITY_CONFIG = {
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
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    icon: Info,
    label: 'Info',
  },
};

export default function IssueCard({ issue }) {
  const cfg = SEVERITY_CONFIG[issue.severity] || SEVERITY_CONFIG.info;
  const Icon = cfg.icon;

  return (
    <div className="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0f1115] space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${cfg.badge}`}
        >
          <Icon className="w-3 h-3" />
          <span>{cfg.label}</span>
        </span>
        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          Line {issue.line}
        </span>
      </div>

      <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
        {issue.title}
      </h4>

      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {issue.explanation}
      </p>
    </div>
  );
}
