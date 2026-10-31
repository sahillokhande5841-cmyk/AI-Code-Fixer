import React from 'react';
import { Card } from '../common/Card';
import { UploadCloud, SearchCode, GitCompare, CheckCircle2 } from 'lucide-react';

export const LandingHowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: <UploadCloud className="w-5 h-5 text-brand-400" />,
      title: 'Paste Code or Connect Repo',
      description: 'Open the Monaco Editor workspace, upload a source file, or point to an active repository project.',
    },
    {
      num: '02',
      icon: <SearchCode className="w-5 h-5 text-violet-400" />,
      title: 'Deep AST Static Analysis',
      description: 'The engine parses syntax tokens, type definitions, and variable scopes to identify the precise line and root cause.',
    },
    {
      num: '03',
      icon: <GitCompare className="w-5 h-5 text-sky-400" />,
      title: 'Deterministic Fix Synthesis',
      description: 'Generates a verified, idiomatic solution accompanied by an architectural AI explanation and test checks.',
    },
    {
      num: '04',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      title: 'Inspect Diff & Apply Patch',
      description: 'Review side-by-side Monaco diff changes, inspect modified tokens, and apply the fix with a single click.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-100/50 dark:bg-navy-900/50 border-t border-slate-200/80 dark:border-navy-750/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-500 mb-2 block">
            Developer Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How AI Code Fixer Works
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            From runtime stack trace or subtle syntax bug to clean, verified production patch in four seamless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <Card key={idx} className="p-6 relative flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-navy-700">
                    {step.icon}
                  </div>
                  <span className="text-2xl font-black font-mono text-slate-300 dark:text-navy-700">
                    {step.num}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
