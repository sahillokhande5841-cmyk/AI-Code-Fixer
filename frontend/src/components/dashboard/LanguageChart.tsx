import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { Card } from '../common/Card';
import { LanguageStatMetric } from '../../types';
import { Code2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface LanguageChartProps {
  data: LanguageStatMetric[];
}

export const LanguageChart: React.FC<LanguageChartProps> = ({ data }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Card className="p-5 flex flex-col justify-between">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400">
          <Code2 className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Language Distribution
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Workload share by programming language
          </p>
        </div>
      </div>

      <div className="h-44 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#131b2e' : '#ffffff',
                borderColor: isDark ? '#1e293b' : '#e2e8f0',
                borderRadius: '8px',
                fontSize: '12px',
                color: isDark ? '#f8fafc' : '#0f172a',
              }}
            />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={4}
              dataKey="sessions"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            6
          </span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">
            Languages
          </span>
        </div>
      </div>

      {/* Grid Legend */}
      <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-100 dark:border-navy-700/60 text-xs">
        {data.map((item) => (
          <div key={item.language} className="flex items-center justify-between">
            <div className="flex items-center gap-2 truncate">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-600 dark:text-slate-300 truncate">
                {item.language}
              </span>
            </div>
            <span className="font-semibold text-slate-900 dark:text-slate-100 pl-1">
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};
