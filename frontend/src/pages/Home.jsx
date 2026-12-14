import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

const STEPS = [
  {
    step: '1',
    title: 'Choose a language',
    desc: 'Select Python, Java, C++, JavaScript, or C.',
  },
  {
    step: '2',
    title: 'Add your code',
    desc: 'Type, paste, upload a file, or load Sample Code.',
  },
  {
    step: '3',
    title: 'Add error context',
    desc: 'Optionally paste a traceback or note.',
  },
  {
    step: '4',
    title: 'Fix and review',
    desc: 'Inspect Diff, Fixed Code, and What I Changed.',
  },
];

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-[#0f1115] text-zinc-900 dark:text-zinc-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-14">
        {/* Hero */}
        <section className="text-center max-w-2xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181b] text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <Code2 className="w-3.5 h-3.5" />
            <span>Free Frontend Code Fixer</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            AI Code Fixer
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Paste broken code on the left, get the corrected version, side-by-side diff, and plain-English explanations on the right.
          </p>

          <div className="pt-2">
            <Link
              to="/editor"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
            >
              <span>Try It</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {LANGUAGE_OPTIONS.map((lang) => (
              <span
                key={lang.id}
                className="px-2.5 py-1 rounded-lg text-xs font-mono border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181b] text-zinc-700 dark:text-zinc-300"
              >
                {lang.label}
              </span>
            ))}
          </div>
        </section>

        {/* How to use this tool */}
        <section className="pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="text-center text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-6">
            How to use this tool?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181b]"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-600/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold flex items-center justify-center mb-2.5">
                  {item.step}
                </div>
                <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
