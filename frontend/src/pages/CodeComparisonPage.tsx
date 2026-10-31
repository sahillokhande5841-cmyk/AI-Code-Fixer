import React from 'react';
import { useDebugging } from '../context/DebuggingContext';
import { useNotification } from '../context/NotificationContext';
import { DiffViewer } from '../components/editor/DiffViewer';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Sparkles, ArrowRight, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CodeComparisonPage: React.FC = () => {
  const { activeSession, sessions, setActiveSession, applyFix } = useDebugging();
  const { success } = useNotification();

  const handleApplyFix = () => {
    applyFix();
    success('Patch Applied', 'Corrected code has been written to the active workspace buffer.');
  };

  if (!activeSession) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          No Session Available for Comparison
        </h2>
        <Link to="/app/workspace" className="mt-4 inline-block">
          <Button variant="primary" size="sm">
            Launch Workspace
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Code Comparison & Diff Viewer
            </h1>
            <Badge variant="purple" size="sm">{activeSession.language}</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Side-by-side AST modification inspection, token deltas, and regression safeguards.
          </p>
        </div>

        {/* Switch Session Dropdown */}
        <div className="flex items-center gap-3">
          <select
            value={activeSession.id}
            onChange={(e) => {
              const target = sessions.find((s) => s.id === e.target.value);
              if (target) setActiveSession(target);
            }}
            className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer shadow-sm"
          >
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                [{s.language}] {s.title}
              </option>
            ))}
          </select>

          <Link to="/app/workspace">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Code2 className="w-3.5 h-3.5" />}
            >
              Open in Editor
            </Button>
          </Link>
        </div>
      </div>

      {/* Diff Viewer Component */}
      <DiffViewer
        session={activeSession}
        onApplyFix={handleApplyFix}
        height="560px"
      />
    </div>
  );
};
