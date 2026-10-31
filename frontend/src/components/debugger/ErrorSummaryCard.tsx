import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { DebuggingSession } from '../../types';
import { 
  AlertOctagon, 
  MapPin, 
  Clock, 
  CheckCircle, 
  ShieldAlert,
  Cpu
} from 'lucide-react';

interface ErrorSummaryCardProps {
  session: DebuggingSession;
}

export const ErrorSummaryCard: React.FC<ErrorSummaryCardProps> = ({ session }) => {
  const severityBadge = {
    critical: <Badge variant="error" dot>Critical Severity</Badge>,
    high: <Badge variant="warning" dot>High Severity</Badge>,
    medium: <Badge variant="info" dot>Medium</Badge>,
    low: <Badge variant="neutral" dot>Low</Badge>,
  }[session.severity];

  const statusBadge = {
    fixed: <Badge variant="success" dot>Resolved / Verified</Badge>,
    unresolved: <Badge variant="error" dot>Unresolved</Badge>,
    investigating: <Badge variant="warning" dot>Investigating</Badge>,
  }[session.status];

  return (
    <Card className="p-5 border-l-4 border-l-rose-500">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-navy-700/70">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-rose-500 dark:text-rose-400">
                {session.errorType}
              </span>
              <span className="text-slate-400 text-xs">•</span>
              <Badge variant="purple" size="sm">{session.errorCategory} Error</Badge>
              <Badge variant="neutral" size="sm">{session.language}</Badge>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
              {session.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {severityBadge}
          {statusBadge}
        </div>
      </div>

      {/* Meta Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs">
        <div>
          <span className="text-slate-400 block mb-1">Error Location</span>
          <div className="flex items-center gap-1.5 font-mono text-slate-700 dark:text-slate-200">
            <MapPin className="w-3.5 h-3.5 text-brand-500" />
            <span className="truncate">{session.location.file}:{session.location.line}:{session.location.column}</span>
          </div>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">Diagnosis Latency</span>
          <div className="flex items-center gap-1.5 font-mono text-slate-700 dark:text-slate-200">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>{session.executionTime}</span>
          </div>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">AI Confidence Score</span>
          <div className="flex items-center gap-1.5 font-semibold text-emerald-500 dark:text-emerald-400">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>{session.fixAccuracy}% Accuracy</span>
          </div>
        </div>

        <div>
          <span className="text-slate-400 block mb-1">Project Target</span>
          <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <Cpu className="w-3.5 h-3.5 text-violet-400" />
            <span className="truncate">{session.projectName}</span>
          </div>
        </div>
      </div>

      {/* Summary Narrative */}
      <div className="mt-4 p-3 rounded-lg bg-slate-50 dark:bg-navy-800/60 border border-slate-200/80 dark:border-navy-700/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
        <span className="font-semibold text-slate-900 dark:text-white">Summary: </span>
        {session.summary}
      </div>
    </Card>
  );
};
