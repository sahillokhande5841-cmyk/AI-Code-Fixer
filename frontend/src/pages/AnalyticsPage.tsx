import React from 'react';
import { Card } from '../components/common/Card';
import { StatCard } from '../components/common/StatCard';
import { Badge } from '../components/common/Badge';
import { MOCK_ANALYTICS } from '../data/mockAnalytics';
import { useTheme } from '../context/ThemeContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  Cell
} from 'recharts';
import { 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Bug, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  Cpu
} from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Telemetry & Analytics
            </h1>
            <Badge variant="purple" size="sm">Realtime Engine Telemetry</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fix success rates, error classification breakdown, and code quality benchmarks.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-white dark:bg-navy-850 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700">
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          <span>Avg Diagnosis Time: <strong className="text-emerald-400">{MOCK_ANALYTICS.averageFixTime}</strong></span>
        </div>
      </div>

      {/* 4 Stat Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Fix Success Rate"
          value={`${MOCK_ANALYTICS.validationSuccessRate}%`}
          change="+1.8%"
          changeType="positive"
          subtext="No syntax or runtime regressions"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-400" />}
          iconBgColor="bg-emerald-500/10 border-emerald-500/20"
        />

        <StatCard
          title="Cumulative Errors Resolved"
          value={MOCK_ANALYTICS.errorsFixed.toLocaleString()}
          change="+14.2%"
          changeType="positive"
          subtext="Automated verified patches"
          icon={<Bug className="w-5 h-5 text-brand-400" />}
          iconBgColor="bg-brand-500/10 border-brand-500/20"
        />

        <StatCard
          title="Mean Time To Remediate"
          value={MOCK_ANALYTICS.averageFixTime}
          change="-42ms"
          changeType="positive"
          subtext="Sub-second compiler speed"
          icon={<Zap className="w-5 h-5 text-amber-400" />}
          iconBgColor="bg-amber-500/10 border-amber-500/20"
        />

        <StatCard
          title="AST Preserved Semantics"
          value="98.7%"
          change="+0.9%"
          changeType="positive"
          subtext="Idiomatic code preservation"
          icon={<ShieldCheck className="w-5 h-5 text-violet-400" />}
          iconBgColor="bg-violet-500/10 border-violet-500/20"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Error Category Distribution Bar Chart */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Error Classification Frequency
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Distribution of bug types resolved across all repositories
              </p>
            </div>
            <Badge variant="info" size="sm">CWE & AST Types</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MOCK_ANALYTICS.errorCategoryDistribution}
                margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? '#1e293b' : '#f1f5f9'}
                  vertical={false}
                />
                <XAxis
                  dataKey="category"
                  stroke={isDark ? '#64748b' : '#94a3b8'}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke={isDark ? '#64748b' : '#94a3b8'}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#131b2e' : '#ffffff',
                    borderColor: isDark ? '#1e293b' : '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: isDark ? '#f8fafc' : '#0f172a',
                  }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {MOCK_ANALYTICS.errorCategoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Programming Language Performance */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Language Success Distribution
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Total debugging volume & fix efficiency by runtime
              </p>
            </div>
            <Badge variant="purple" size="sm">Multi-Compiler</Badge>
          </div>

          <div className="space-y-3 pt-2">
            {MOCK_ANALYTICS.languageDistribution.map((lang) => {
              const successPercent = Math.round((lang.fixes / lang.sessions) * 100);
              return (
                <div key={lang.language} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between font-medium">
                    <span className="text-slate-800 dark:text-slate-200">
                      {lang.language}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                      {lang.fixes} / {lang.sessions} fixed ({successPercent}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-navy-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${successPercent}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Code Quality Overview Benchmarks */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Code Quality & Zero-Regression Index
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Evaluated against industry standards (ISO/IEC 25010 and SonarQube rules)
            </p>
          </div>
          <Badge variant="success" size="sm">Passing All Benchmarks</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
          {MOCK_ANALYTICS.codeQualityMetrics.map((qm) => (
            <div
              key={qm.metric}
              className="p-3.5 rounded-xl border border-slate-200/80 dark:border-navy-700 bg-slate-50/50 dark:bg-navy-800/40 text-xs"
            >
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1">
                {qm.metric}
              </span>
              <div className="flex items-baseline justify-between">
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  {qm.score}%
                </span>
                <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-semibold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  <span>Above {qm.benchmark}% target</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
