import React from 'react';
import { Card } from '../common/Card';
import { Sparkles, BrainCircuit } from 'lucide-react';

interface AIExplanationCardProps {
  explanation: string;
}

export const AIExplanationCard: React.FC<AIExplanationCardProps> = ({ explanation }) => {
  return (
    <Card className="p-5 border-l-4 border-l-violet-500">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20">
          <BrainCircuit className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            AI Deep Explanation & Static AST Reasoning
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Automated reasoning model analysis against language specification & runtime contracts
          </p>
        </div>
      </div>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
        {explanation}
      </p>
    </Card>
  );
};
