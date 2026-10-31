import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { 
  ArrowRight, 
  Sparkles, 
  Terminal, 
  CheckCircle2, 
  ShieldAlert, 
  Play, 
  Cpu, 
  Layers
} from 'lucide-react';

export const LandingHero: React.FC = () => {
  const [activeCodeTab, setActiveCodeTab] = useState<'buggy' | 'fixed'>('fixed');

  return (
    <div className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-600/20 to-violet-600/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-400 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>AI Code Fixer Phase 1: Developer Preview</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
            <span className="text-slate-400">Deterministic AST Debugging</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]">
            Fix Complex Software Bugs{' '}
            <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-violet-400 bg-clip-text text-transparent">
              In Milliseconds.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            An enterprise-grade developer debugging platform powered by deep static syntax tree analysis, 
            zero-regression validation, and context-aware automated code repair.
          </p>

          {/* CTA Group */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/app/workspace">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Sparkles className="w-4 h-4 text-amber-300" />}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="shadow-glow"
              >
                Try Live Code Workspace
              </Button>
            </Link>

            <Link to="/app/overview">
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Layers className="w-4 h-4 text-slate-400" />}
              >
                Explore SaaS Dashboard
              </Button>
            </Link>
          </div>

          {/* Guarantees */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Multi-language AST Parsing</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero-Regression Guarantees</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Local Privacy Compliant</span>
            </span>
          </div>
        </div>

        {/* Interactive Code Preview Window */}
        <div className="mt-14 max-w-4xl mx-auto rounded-2xl border border-slate-200/80 dark:border-navy-700 bg-white dark:bg-navy-900 shadow-2xl overflow-hidden">
          {/* Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-navy-950 border-b border-slate-200 dark:border-navy-750">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                src/services/pricing.ts — TypeScript
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-200 dark:bg-navy-850 rounded-lg p-0.5 text-xs font-semibold">
                <button
                  onClick={() => setActiveCodeTab('buggy')}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    activeCodeTab === 'buggy'
                      ? 'bg-rose-500/20 text-rose-400'
                      : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  Buggy Original
                </button>
                <button
                  onClick={() => setActiveCodeTab('fixed')}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    activeCodeTab === 'fixed'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  AI Fixed (99.4% Match)
                </button>
              </div>
            </div>
          </div>

          {/* Window Body */}
          <div className="p-5 font-mono text-xs sm:text-sm bg-slate-950 text-slate-200 overflow-x-auto leading-relaxed">
            {activeCodeTab === 'buggy' ? (
              <pre className="text-rose-300">
{`1  export function calculateOrderTotal(order: OrderSummary): number {
2    // BUG: quantity is optional; multiplying undefined produces NaN
3    const subtotal = order.items.reduce((acc, item) => {
4      return acc + (item.price * item.quantity); // ❌ NaN risk
5    }, 0);
6
7    let discount = 0;
8    // BUG: Unhandled TypeError if discountCode is undefined
9    if (order.discountCode.toUpperCase() === "SAVE20") { // ❌ Uncaught TypeError
10     discount = subtotal * 0.2;
11   }
12   return subtotal - discount;
13 }`}
              </pre>
            ) : (
              <pre className="text-emerald-300">
{`1  export function calculateOrderTotal(order: OrderSummary): number {
2    if (!order || !Array.isArray(order.items)) return 0;
3
4    // FIX: Sanitized with null-coalescing default quantity
5    const subtotal = order.items.reduce((acc, item) => {
6      const qty = Math.max(0, item.quantity ?? 1);
7      return acc + (item.price * qty); // ✓ Safe calculation
8    }, 0);
9
10   let discount = 0;
11   // FIX: Optional chaining & safe case-insensitive comparison
12   if (order.discountCode?.trim().toUpperCase() === "SAVE20") { // ✓ Null safe
13     discount = subtotal * 0.2;
14   }
15   return Math.max(0, Number((subtotal - discount).toFixed(2)));
16 }`}
              </pre>
            )}
          </div>

          {/* Quick analysis summary bar */}
          <div className="px-5 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="font-semibold text-emerald-400">Diagnosis:</span>
              <span>Fixed 2 runtime regressions in 342ms with 0 semantic drift.</span>
            </div>
            <Link
              to="/app/debugger"
              className="font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              <span>View Full Diagnostic Breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
