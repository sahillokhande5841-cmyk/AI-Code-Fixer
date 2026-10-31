import React from 'react';
import { Card } from '../common/Card';
import { Lightbulb } from 'lucide-react';

interface SolutionCardProps {
  solution: string;
}

export const SolutionCard: React.FC<SolutionCardProps> = ({ solution }) => {
  return (
    <Card className="p-5 h-full">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Lightbulb className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Suggested Solution
        </h3>
      </div>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
        {solution}
      </p>
    </Card>
  );
};
