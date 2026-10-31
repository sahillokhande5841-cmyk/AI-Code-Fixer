import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { SUPPORTED_LANGUAGES } from '../../data/mockLanguages';
import { Code2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LandingSupportedLanguages: React.FC = () => {
  const extendedLanguages = [
    ...SUPPORTED_LANGUAGES,
    {
      id: 'csharp',
      name: 'C#',
      extension: '.cs',
      monacoLanguage: 'csharp',
      version: '.NET 8',
      defaultCode: '',
      sampleErrorCode: '',
    },
    {
      id: 'php',
      name: 'PHP',
      extension: '.php',
      monacoLanguage: 'php',
      version: '8.3',
      defaultCode: '',
      sampleErrorCode: '',
    },
  ];

  return (
    <section id="languages" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-500 mb-2 block">
            Polyglot Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Supported Programming Languages
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Native Abstract Syntax Tree grammar models tuned for each language ecosystem and modern runtime.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {extendedLanguages.map((lang) => (
            <Card
              key={lang.id}
              className="p-4 hover:border-violet-500/40 hover:shadow-glow-violet transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-brand-400">
                  {lang.extension}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-navy-800 text-slate-500 dark:text-slate-400">
                  {lang.version}
                </span>
              </div>

              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {lang.name}
              </h4>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100 dark:border-navy-750 text-[11px]">
                <span className="text-emerald-500 font-medium">AST Ready</span>
                <Link
                  to="/app/workspace"
                  className="text-slate-400 hover:text-brand-400 flex items-center gap-1"
                >
                  <span>Test</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
