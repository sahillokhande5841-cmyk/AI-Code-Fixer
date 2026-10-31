import React from 'react';
import { Link } from 'react-router-dom';
import { TerminalSquare, Globe, Code2, ShieldCheck } from 'lucide-react';

export const LandingFooter: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-navy-750/80 bg-white dark:bg-navy-950 py-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand info */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-violet-600 flex items-center justify-center text-white shadow-glow">
                <TerminalSquare className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                AI Code Fixer
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed mb-4">
              Autonomous developer debugging platform powered by deterministic static AST grammar analysis and zero-regression verification.
            </p>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="p-2 rounded-lg bg-slate-100 dark:bg-navy-800 text-brand-400">
                <Code2 className="w-4 h-4" />
              </span>
              <span className="p-2 rounded-lg bg-slate-100 dark:bg-navy-800 text-brand-400">
                <Globe className="w-4 h-4" />
              </span>
              <span className="p-2 rounded-lg bg-slate-100 dark:bg-navy-800 text-brand-400">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
              Product
            </h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
              <li><Link to="/app/workspace" className="hover:text-brand-500">Monaco Workspace</Link></li>
              <li><Link to="/app/debugger" className="hover:text-brand-500">AI Debugger</Link></li>
              <li><Link to="/app/comparison" className="hover:text-brand-500">Diff Engine</Link></li>
              <li><Link to="/app/projects" className="hover:text-brand-500">Project Management</Link></li>
              <li><Link to="/app/analytics" className="hover:text-brand-500">Fix Telemetry</Link></li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
              Languages
            </h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
              <li><Link to="/app/workspace" className="hover:text-brand-500">Python 3.12</Link></li>
              <li><Link to="/app/workspace" className="hover:text-brand-500">TypeScript 5.4</Link></li>
              <li><Link to="/app/workspace" className="hover:text-brand-500">Go 1.22</Link></li>
              <li><Link to="/app/workspace" className="hover:text-brand-500">Rust 1.77</Link></li>
              <li><Link to="/app/workspace" className="hover:text-brand-500">OpenJDK 21</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-slate-500 dark:text-slate-400">
              <li><Link to="/login" className="hover:text-brand-500">Sign In</Link></li>
              <li><Link to="/signup" className="hover:text-brand-500">Register</Link></li>
              <li><Link to="/app/settings" className="hover:text-brand-500">Settings</Link></li>
              <li><span className="text-slate-400">Phase 1 Architecture</span></li>
              <li><span className="text-emerald-500 font-semibold">Systems 100% Operational</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-navy-800 flex flex-wrap items-center justify-between gap-4 text-slate-500 dark:text-slate-400 text-[11px]">
          <p>© 2026 AI Code Fixer. All rights reserved. Built for senior engineering teams.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Security Audit</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
