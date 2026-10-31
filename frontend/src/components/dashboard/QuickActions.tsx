import React from 'react';
import { Card } from '../common/Card';
import { 
  Code2, 
  Sparkles, 
  FolderPlus, 
  BookOpen, 
  Zap, 
  ShieldCheck 
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickActionsProps {
  onCreateProject?: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onCreateProject }) => {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Quick Actions
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Rapid access shortcuts for developer workflow
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          to="/app/workspace"
          className="p-3 rounded-xl border border-slate-200/80 dark:border-navy-700 bg-slate-50 dark:bg-navy-800/70 hover:bg-white dark:hover:bg-navy-750 hover:border-brand-500/50 hover:shadow-glow transition-all flex flex-col items-center text-center group"
        >
          <div className="p-2.5 rounded-lg bg-brand-500/10 text-brand-400 mb-2 group-hover:scale-110 transition-transform">
            <Code2 className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            Open Workspace
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            Monaco editor sandbox
          </span>
        </Link>

        <Link
          to="/app/debugger"
          className="p-3 rounded-xl border border-slate-200/80 dark:border-navy-700 bg-slate-50 dark:bg-navy-800/70 hover:bg-white dark:hover:bg-navy-750 hover:border-violet-500/50 hover:shadow-glow-violet transition-all flex flex-col items-center text-center group"
        >
          <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400 mb-2 group-hover:scale-110 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            AI Debugger
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            View active diagnosis
          </span>
        </Link>

        <button
          onClick={onCreateProject}
          className="p-3 rounded-xl border border-slate-200/80 dark:border-navy-700 bg-slate-50 dark:bg-navy-800/70 hover:bg-white dark:hover:bg-navy-750 hover:border-emerald-500/50 hover:shadow-glow transition-all flex flex-col items-center text-center group"
        >
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
            <FolderPlus className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            New Project
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            Register repository
          </span>
        </button>

        <Link
          to="/app/analytics"
          className="p-3 rounded-xl border border-slate-200/80 dark:border-navy-700 bg-slate-50 dark:bg-navy-800/70 hover:bg-white dark:hover:bg-navy-750 hover:border-amber-500/50 hover:shadow-glow transition-all flex flex-col items-center text-center group"
        >
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 mb-2 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            Code Health
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            Zero-regression rate
          </span>
        </Link>
      </div>
    </Card>
  );
};
