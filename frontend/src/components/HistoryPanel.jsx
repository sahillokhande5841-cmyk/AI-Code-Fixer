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
    <div className="flex flex-col h-full text-xs">
      {/* Sidebar Section Header */}
      <div className="h-9 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] flex items-center justify-between shrink-0">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#555555] dark:text-[#bbbbbb]">
          History ({history.length})
        </span>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-[11px] text-[#666666] dark:text-[#999999] hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto py-1">
        {history.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <Clock className="w-4 h-4 text-[#888888] mx-auto mb-2" />
            <p className="text-xs font-medium text-[#333333] dark:text-[#cccccc]">
              No history yet
            </p>
            <p className="mt-1 text-[11px] text-[#666666] dark:text-[#8c8c8c] leading-relaxed">
              Fixed sessions will appear here automatically.
            </p>
          </div>
        ) : (
          <ul>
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
                  className={`group relative border-l-2 transition-colors ${
                    isActive
                      ? 'border-l-[#007acc] bg-[#e4e6f1] dark:bg-[#37373d]'
                      : 'border-l-transparent hover:bg-[#e8e8e8] dark:hover:bg-[#2a2d2e]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    className="w-full text-left px-3 py-2 pr-8"
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="font-mono text-[10px] font-semibold text-[#007acc]">
                        {langInfo.fileName}
                      </span>
                      <span className="text-[10px] text-[#666666] dark:text-[#8c8c8c]">
                        {item.issueCount} {item.issueCount === 1 ? 'issue' : 'issues'}
                      </span>
                    </div>

                    <p className="text-[12px] font-mono text-[#1e1e1e] dark:text-[#cccccc] truncate">
                      {firstLine}
                    </p>

                    <p className="mt-0.5 text-[10px] text-[#666666] dark:text-[#8c8c8c]">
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
                    className="absolute top-2 right-2 p-1 rounded-sm text-[#888888] hover:text-rose-500 dark:hover:text-rose-400 hover:bg-[#d4d4d4] dark:hover:bg-[#3c3c3c] opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
