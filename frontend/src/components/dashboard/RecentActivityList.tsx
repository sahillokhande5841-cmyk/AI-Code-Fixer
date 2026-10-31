import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { DebuggingSession } from '../../types';
import { Bug, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDebugging } from '../../context/DebuggingContext';

interface RecentActivityListProps {
  sessions: DebuggingSession[];
}

export const RecentActivityList: React.FC<RecentActivityListProps> = ({ sessions }) => {
  const { setActiveSession } = useDebugging();

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Bug className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Recent Debugging Activity
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest AST analyses and automated verification sessions
            </p>
          </div>
        </div>

        <Link
          to="/app/history"
          className="text-xs font-semibold text-brand-500 hover:text-brand-400 flex items-center gap-1 transition-colors"
        >
          <span>View History</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-2.5">
        {sessions.slice(0, 5).map((session) => (
          <div
            key={session.id}
            className="p-3 rounded-lg border border-slate-200/80 dark:border-navy-750 bg-slate-50/50 dark:bg-navy-800/40 hover:bg-slate-100 dark:hover:bg-navy-750/70 hover:border-brand-500/40 transition-all flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {session.title}
                </span>
                <Badge variant="purple" size="sm">{session.language}</Badge>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{session.projectName}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{session.timestamp}</span>
                </span>
                <span>•</span>
                <span className="text-emerald-500 font-medium">
                  {session.fixAccuracy}% Accuracy
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/app/debugger"
                onClick={() => setActiveSession(session)}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-brand-500/10 text-brand-400 hover:bg-brand-500/20 border border-brand-500/20 transition-colors"
              >
                Inspect
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
