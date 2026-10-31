import React from 'react';
import { Card } from '../common/Card';
import { 
  GitBranch, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  FileDiff, 
  Terminal, 
  BrainCircuit, 
  SearchCheck 
} from 'lucide-react';

export const LandingFeatures: React.FC = () => {
  const features = [
    {
      icon: <BrainCircuit className="w-5 h-5 text-brand-400" />,
      title: 'Static AST Semantic Parsing',
      description: 'Parses full Abstract Syntax Trees into structured symbol graphs to pinpoint root causes rather than guessing from stack traces.',
      badge: 'Compiler Level',
    },
    {
      icon: <FileDiff className="w-5 h-5 text-violet-400" />,
      title: 'Deterministic Code Fixes',
      description: 'Generates clean, idiomatic code modifications with zero hallucinations. Every suggested line preserves codebase conventions.',
      badge: '99.4% Accuracy',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Zero-Regression Guard',
      description: 'Runs automated boundary-value simulations and unit test assertions to guarantee patches never introduce new defects.',
      badge: 'Automated Audit',
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: 'Sub-Second Latency',
      description: 'High-performance tokenizer and analysis pipeline delivers verified fixes with diagnosis latency under 350ms.',
      badge: '< 350ms',
    },
    {
      icon: <GitBranch className="w-5 h-5 text-sky-400" />,
      title: 'Interactive Monaco Diff Viewer',
      description: 'Side-by-side and inline diff editors powered by Monaco with highlighted change statistics and modification explanations.',
      badge: 'Monaco Core',
    },
    {
      icon: <SearchCheck className="w-5 h-5 text-rose-400" />,
      title: 'Vulnerability Detection',
      description: 'Identifies SQL injection, memory safety violations, race conditions, and unhandled nil pointers before production deployment.',
      badge: 'CWE Compliance',
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-100/50 dark:bg-navy-900/50 border-y border-slate-200/80 dark:border-navy-750/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-500 mb-2 block">
            Engineered For Modern Dev Teams
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built Like An Enterprise Compiler
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            AI Code Fixer combines deterministic static analysis with intelligent language models to deliver reliable, production-ready bug remediation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <Card
              key={idx}
              className="p-6 hover:border-brand-500/40 hover:shadow-glow transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 group-hover:scale-105 transition-transform">
                  {feat.icon}
                </div>
                <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-700">
                  {feat.badge}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {feat.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {feat.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
