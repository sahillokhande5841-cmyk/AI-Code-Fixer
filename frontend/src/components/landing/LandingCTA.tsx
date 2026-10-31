import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { ArrowRight, Sparkles, TerminalSquare } from 'lucide-react';

export const LandingCTA: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-tr from-brand-900/60 via-navy-900 to-violet-950/60 border border-brand-500/30 shadow-2xl text-center overflow-hidden">
          {/* Background glow circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[250px] bg-brand-500/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-brand-600/30 border border-brand-500/40 text-brand-400 flex items-center justify-center mx-auto mb-6 shadow-glow">
              <TerminalSquare className="w-6 h-6" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready To Eliminate Debugging Bottlenecks?
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Experience the next generation of deterministic developer debugging tools. 
              Zero setup required to test the live Monaco editor workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link to="/app/workspace">
                <Button
                  variant="primary"
                  size="lg"
                  leftIcon={<Sparkles className="w-4 h-4 text-amber-300" />}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Start Debugging Now
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="secondary" size="lg">
                  Create Developer Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
