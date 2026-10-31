import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDebugging } from '../context/DebuggingContext';
import { useNotification } from '../context/NotificationContext';
import { ErrorSummaryCard } from '../components/debugger/ErrorSummaryCard';
import { RootCauseCard } from '../components/debugger/RootCauseCard';
import { SolutionCard } from '../components/debugger/SolutionCard';
import { AIExplanationCard } from '../components/debugger/AIExplanationCard';
import { CorrectedCodePanel } from '../components/debugger/CorrectedCodePanel';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { 
  Sparkles, 
  FileDiff, 
  Code2, 
  CheckCircle2, 
  ArrowRight,
  ListFilter
} from 'lucide-react';

export const AIDebuggerPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    activeSession, 
    setActiveSession, 
    sessions, 
    applyFix 
  } = useDebugging();
  const { success } = useNotification();

  const handleApplyFix = () => {
    applyFix();
    success('Fix Applied', 'Updated active buffer in Code Workspace with corrected code.');
  };

  if (!activeSession) {
    return (
      <div className="py-20 text-center">
        <Sparkles className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-pulse" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          No Active Debugging Session
        </h2>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Select a session from history or open the workspace to analyze code.
        </p>
        <Link to="/app/workspace" className="mt-6 inline-block">
          <Button variant="primary" size="sm">
            Open Code Workspace
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header with Session Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              AI Debugger & Diagnosis
            </h1>
            <Badge variant="purple" size="sm">Session {activeSession.id}</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Semantic root cause analysis, compiler diagnostics, and verified code synthesis.
          </p>
        </div>

        {/* Switch Session Dropdown */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            Switch Session:
          </span>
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
                [{s.language}] {s.errorType} - {s.projectName}
              </option>
            ))}
          </select>

          <Link to="/app/comparison">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<FileDiff className="w-3.5 h-3.5" />}
            >
              Compare Diff
            </Button>
          </Link>

          <Button
            size="sm"
            variant="primary"
            onClick={handleApplyFix}
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Apply Fix
          </Button>
        </div>
      </div>

      {/* 1. Error Summary Card */}
      <ErrorSummaryCard session={activeSession} />

      {/* 2. Root Cause and Suggested Solution Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RootCauseCard rootCause={activeSession.rootCause} />
        <SolutionCard solution={activeSession.suggestedSolution} />
      </div>

      {/* 3. AI Explanation & AST Reasoning */}
      <AIExplanationCard explanation={activeSession.aiExplanation} />

      {/* 4. Corrected Code Panel */}
      <CorrectedCodePanel
        code={activeSession.correctedCode}
        language={activeSession.language}
        onApply={handleApplyFix}
      />
    </div>
  );
};
