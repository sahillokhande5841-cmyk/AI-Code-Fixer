import React from 'react';
import { Card } from '../common/Card';
import { Target, Bug } from 'lucide-react';

interface RootCauseCardProps {
  rootCause: string;
}

export const RootCauseCard: React.FC<RootCauseCardProps> = ({ rootCause }) => {
  return (
    <Card className="p-5 h-full">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Target className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Identified Root Cause
        </h3>
      </div>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
        {rootCause}
      </p>
    </Card>
  );
};
