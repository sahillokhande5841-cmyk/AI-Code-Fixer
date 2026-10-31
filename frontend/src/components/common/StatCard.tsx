import React from 'react';
import { Card } from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  subtext?: string;
  icon: React.ReactNode;
  iconBgColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeType = 'positive',
  subtext,
  icon,
  iconBgColor = 'bg-brand-500/10 text-brand-400 border-brand-500/20',
}) => {
  return (
    <Card className="p-5 relative overflow-hidden group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-1">
            {title}
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </h3>
        </div>
        <div
          className={`p-3 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 duration-200 ${iconBgColor}`}
        >
          {icon}
        </div>
      </div>

      {(change || subtext) && (
        <div className="mt-4 flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-navy-700/60 text-xs">
          {change && (
            <span
              className={`inline-flex items-center gap-0.5 font-semibold ${
                changeType === 'positive'
                  ? 'text-emerald-500 dark:text-emerald-400'
                  : changeType === 'negative'
                  ? 'text-rose-500 dark:text-rose-400'
                  : 'text-slate-500'
              }`}
            >
              {changeType === 'positive' && <TrendingUp className="w-3.5 h-3.5" />}
              {changeType === 'negative' && <TrendingDown className="w-3.5 h-3.5" />}
              {change}
            </span>
          )}
          {subtext && (
            <span className="text-slate-500 dark:text-slate-400 truncate">
              {subtext}
            </span>
          )}
        </div>
      )}
    </Card>
  );
};
