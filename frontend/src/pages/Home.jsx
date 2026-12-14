import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bug,
  GitCompare,
  History,
  Download,
  Code2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

const FEATURES = [
  {
    icon: Bug,
    title: 'Multi-Language Bug Detection',
    description:
      'Analyze Python, Java, C++, JavaScript, and C code with simulated diagnostics and line numbers.',
  },
  {
    icon: GitCompare,
    title: 'Side-by-Side Monaco Diff',
    description:
      'Compare original vs. fixed code directly inside a VS Code-style diff editor.',
  },
  {
    icon: History,
    title: 'Local Session History',
    description:
      'Save previous fixes automatically in localStorage and reopen or delete sessions anytime.',
  },
  {
    icon: Download,
    title: 'Copy & Download Output',
    description:
      'Copy corrected code to clipboard or download the fixed file with the proper extension.',
  },
];

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-2.75rem)] bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-[#cccccc] transition-colors">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        {/* Hero + Compact VS Code Mockup */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm border border-[#e0e0e0] dark:border-[#3c3c3c] bg-[#f3f3f3] dark:bg-[#252526] text-[11px] font-mono text-[#007acc]">
              <Code2 className="w-3.5 h-3.5" />
              <span>VS Code-Inspired Debugging Workbench</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1e1e1e] dark:text-white">
              AI Code Fixer
            </h1>

            <p className="text-sm sm:text-base text-[#555555] dark:text-[#9d9d9d] leading-relaxed">
              A fast, frontend-only developer workbench for inspecting buggy snippets, viewing
              line-level explanations, and comparing corrected code in a familiar IDE layout.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/editor"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-medium bg-[#007acc] hover:bg-[#0062a3] text-white transition-colors"
              >
                <span>Open Editor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/editor"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-[#f3f3f3] dark:bg-[#252526] text-[#1e1e1e] dark:text-[#cccccc] hover:bg-[#e8e8e8] dark:hover:bg-[#2d2d2d] transition-colors"
              >
                <span>Try It</span>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#666666] dark:text-[#8c8c8c] mr-1">
                Languages:
              </span>
              {LANGUAGE_OPTIONS.map((lang) => (
                <span
                  key={lang.id}
                  className="px-2 py-0.5 rounded-sm text-[11px] font-mono border border-[#e0e0e0] dark:border-[#3c3c3c] bg-[#f3f3f3] dark:bg-[#252526] text-[#333333] dark:text-[#cccccc]"
                >
                  {lang.label}
                </span>
              ))}
            </div>
          </div>

          {/* Compact VS Code Workbench Preview */}
          <div className="lg:col-span-6 rounded-sm border border-[#d4d4d4] dark:border-[#3c3c3c] bg-[#f3f3f3] dark:bg-[#252526] overflow-hidden">
            {/* Mock Title Bar */}
            <div className="h-8 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#e8e8e8] dark:bg-[#181818] flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#555555] dark:text-[#9d9d9d]">
                main.py — AI Code Fixer
              </span>
              <span className="px-1.5 py-0.5 rounded-sm bg-[#10b981]/15 text-[#10b981] text-[10px]">
                2 Issues Fixed
              </span>
            </div>

            {/* Mock Tab Bar */}
            <div className="flex border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#ececec] dark:bg-[#2d2d2d] text-[11px] font-mono">
              <div className="px-3 py-1.5 bg-white dark:bg-[#1e1e1e] border-t-2 border-t-[#007acc] border-r border-[#e0e0e0] dark:border-[#2b2b2b] text-[#1e1e1e] dark:text-white">
                Diff View
              </div>
              <div className="px-3 py-1.5 text-[#666666] dark:text-[#8c8c8c]">
                main.py
              </div>
            </div>

            {/* Mock Diff Rows */}
            <div className="p-3 bg-white dark:bg-[#1e1e1e] font-mono text-[11px] leading-relaxed space-y-0.5 overflow-x-auto">
              <div className="text-[#666666] dark:text-[#8c8c8c]">
                1 &nbsp; def calculate_average(numbers):
              </div>
              <div className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-1">
                2 + &nbsp;&nbsp;&nbsp;if not numbers: return 0
              </div>
              <div className="bg-rose-500/10 text-rose-700 dark:text-rose-400 px-1">
                3 - &nbsp;&nbsp;&nbsp;for n in numbers
              </div>
              <div className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-1">
                3 + &nbsp;&nbsp;&nbsp;for n in numbers:
              </div>
              <div className="text-[#666666] dark:text-[#8c8c8c]">
                4 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;total += n
              </div>
            </div>

            {/* Mock Problems Strip */}
            <div className="border-t border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#f3f3f3] dark:bg-[#252526] px-3 py-2 text-[11px] space-y-1">
              <div className="font-semibold text-[10px] uppercase tracking-wider text-[#555555] dark:text-[#9d9d9d]">
                Problems (2)
              </div>
              <div className="flex items-center gap-2 text-[#333333] dark:text-[#cccccc]">
                <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span className="truncate">SyntaxError: Missing colon after for-loop header</span>
                <span className="ml-auto font-mono text-[10px] text-[#666666] dark:text-[#8c8c8c]">
                  Ln 3
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#333333] dark:text-[#cccccc]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                <span className="truncate">ZeroDivisionError guard applied</span>
                <span className="ml-auto font-mono text-[10px] text-[#666666] dark:text-[#8c8c8c]">
                  Ln 2
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Clean 4-Item Feature List */}
        <section className="border-t border-[#e0e0e0] dark:border-[#2b2b2b] pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-4 rounded-sm border border-[#e0e0e0] dark:border-[#3c3c3c] bg-[#f8f8f8] dark:bg-[#252526]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-[#007acc]" />
                    <h2 className="text-xs font-semibold text-[#1e1e1e] dark:text-white">
                      {feature.title}
                    </h2>
                  </div>
                  <p className="text-xs text-[#555555] dark:text-[#9d9d9d] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
