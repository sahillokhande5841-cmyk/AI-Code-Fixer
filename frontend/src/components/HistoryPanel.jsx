import { Trash2, Clock } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

function formatDateTime(isoString) {
  try {
    const date = new Date(isoString);
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Just now';
  }
}

export default function HistoryPanel({
  history,
  activeId,
  onSelect,
  onDelete,
  onClearAll,
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {history.length} saved {history.length === 1 ? 'session' : 'sessions'}
        </span>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 text-center">
          <Clock className="w-5 h-5 text-zinc-400 mx-auto mb-2" />
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            No history yet
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Your fixed code sessions will appear here automatically.
          </p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {history.map((item) => {
            const langInfo =
              LANGUAGE_OPTIONS.find((l) => l.id === item.language) ||
              LANGUAGE_OPTIONS[0];
            const isActive = item.id === activeId;
            const firstLine =
              item.originalCode.split('\n').find((l) => l.trim()) || 'Code snippet';

            return (
              <li
                key={item.id}
                className={`group relative rounded-xl border transition-colors ${
                  isActive
                    ? 'border-emerald-500/50 bg-emerald-500/5'
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="w-full text-left p-3 pr-9"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                      {langInfo.label}
                    </span>
                    <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.issueCount} {item.issueCount === 1 ? 'issue' : 'issues'}
                    </span>
                  </div>

                  <p className="text-xs font-mono text-zinc-800 dark:text-zinc-200 truncate">
                    {firstLine}
                  </p>

                  <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {formatDateTime(item.createdAt)}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                  aria-label="Delete history entry"
                  title="Delete entry"
                  className="absolute top-2.5 right-2.5 p-1 rounded-md text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
