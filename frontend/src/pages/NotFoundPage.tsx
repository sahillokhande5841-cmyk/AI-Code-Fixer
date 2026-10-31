import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { TerminalSquare, ArrowLeft, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col items-center justify-center p-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-500 flex items-center justify-center mb-6 shadow-glow">
        <TerminalSquare className="w-8 h-8" />
      </div>

      <span className="font-mono text-xs font-bold text-brand-500 uppercase tracking-widest mb-2">
        Error 404 • AST Route Not Found
      </span>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        Page Does Not Exist
      </h1>

      <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
        The requested endpoint could not be resolved in the AI Code Fixer route tree.
      </p>

      <div className="mt-8 flex items-center gap-3">
        <Link to="/app/overview">
          <Button variant="primary" size="sm" leftIcon={<Home className="w-4 h-4" />}>
            Back to Dashboard
          </Button>
        </Link>
        <Link to="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Landing Page
          </Button>
        </Link>
      </div>
    </div>
  );
};
