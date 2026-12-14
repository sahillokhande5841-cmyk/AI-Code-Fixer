import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const SEVERITY_ICON = {
  error: <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />,
  warning: <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />,
  info: <Info className="w-3.5 h-3.5 text-[#007acc] shrink-0 mt-0.5" />,
};

export default function IssueCard({ issue, onSelectLine }) {
  const icon = SEVERITY_ICON[issue.severity] || SEVERITY_ICON.info;

  return (
    <button
      type="button"
      onClick={() => onSelectLine?.(issue.line)}
      className="w-full text-left px-3 py-2 border-b border-[#e8e8e8] dark:border-[#2b2b2b] hover:bg-[#e8e8e8] dark:hover:bg-[#2a2d2e] transition-colors flex items-start gap-2.5 group"
    >
      {icon}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#1e1e1e] dark:text-[#cccccc] group-hover:text-[#007acc] dark:group-hover:text-white truncate">
            {issue.title}
          </span>
          <span className="shrink-0 px-1.5 py-0.5 rounded-sm bg-[#e0e0e0] dark:bg-[#333333] text-[10px] font-mono text-[#333333] dark:text-[#bbbbbb]">
            Ln {issue.line}
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-[#555555] dark:text-[#9d9d9d] leading-snug">
          {issue.explanation}
        </p>
      </div>
    </button>
  );
}
