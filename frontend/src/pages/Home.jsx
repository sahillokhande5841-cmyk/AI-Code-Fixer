import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bug,
  GitCompare,
  History,
  CheckCircle2,
  Code2,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Bug,
    title: 'Multi-Language Bug Detection',
    description:
      'Analyze Python, Java, C++, JavaScript, and C snippets to spot syntax mistakes, null references, and logic flaws.',
  },
  {
    icon: GitCompare,
    title: 'Side-by-Side Diff View',
    description:
      'Compare original code and corrected output with line-by-line highlighting and clear issue explanations.',
  },
  {
    icon: History,
    title: 'Persistent Local History',
    description:
      'Automatically save your debugging sessions in localStorage so you can reopen, review, or remove past fixes anytime.',
  },
  {
    icon: CheckCircle2,
    title: 'Copy & Download Ready',
    description:
      'Copy fixed code to your clipboard or download the corrected source file with the right extension in one click.',
  },
];

const LANGUAGES = ['Python', 'Java', 'C++', 'JavaScript', 'C'];

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-6">
            <Code2 className="w-3.5 h-3.5" />
            <span>Developer Debugging Workspace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
            AI Code Fixer
          </h1>

          <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            Paste buggy code, select your programming language, and inspect simulated diagnostics,
            corrected source code, and line-by-line explanations in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/editor"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              <span>Try It</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#features"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              View Features
            </a>
          </div>

          {/* Supported Languages */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mr-1">
              Supported languages:
            </span>
            {LANGUAGES.map((lang) => (
              <span
                key={lang}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section
        id="features"
        className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 py-14 sm:py-16"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-8">
            Built for clean, fast code inspection
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 hover:border-violet-500/40 dark:hover:border-violet-500/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-3.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
