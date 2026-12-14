import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

const FEATURES = [
  'Syntax & logic issue detection with explanations',
  'Side-by-side Original vs. Fixed diff viewer',
  'Copy or download fixed code in one click',
  'Automatic localStorage history & dark/light mode',
];

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-2.75rem)] bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-[#cccccc] flex items-center">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm border border-[#e0e0e0] dark:border-[#3c3c3c] bg-[#f3f3f3] dark:bg-[#252526] text-xs font-mono text-[#007acc]">
            <Code2 className="w-3.5 h-3.5" />
            <span>Frontend Code Debugger</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1e1e1e] dark:text-white">
            AI Code Fixer
          </h1>

          <p className="text-sm sm:text-base text-[#555555] dark:text-[#9d9d9d] leading-relaxed">
            Paste buggy code, pick a language, and view detected issues with side-by-side fixes in a clean VS Code-style editor.
          </p>

          <div className="pt-2">
            <Link
              to="/editor"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-medium bg-[#007acc] hover:bg-[#0062a3] text-white transition-colors"
            >
              <span>Try It</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#e0e0e0] dark:border-[#2b2b2b]">
          <span className="text-xs text-[#666666] dark:text-[#8c8c8c] mr-1">
            Supports:
          </span>
          {LANGUAGE_OPTIONS.map((lang) => (
            <span
              key={lang.id}
              className="px-2 py-0.5 rounded-sm text-xs font-mono border border-[#e0e0e0] dark:border-[#3c3c3c] bg-[#f3f3f3] dark:bg-[#252526]"
            >
              {lang.label}
            </span>
          ))}
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#555555] dark:text-[#9d9d9d]">
          {FEATURES.map((item) => (
            <li
              key={item}
              className="px-3 py-2.5 rounded-sm border border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#f8f8f8] dark:bg-[#252526]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
