import { AnalyticsData } from '../types';

export const MOCK_ANALYTICS: AnalyticsData = {
  totalSessions: 1428,
  errorsDetected: 3892,
  errorsFixed: 3745,
  validationSuccessRate: 96.2,
  averageFixTime: '264ms',
  dailyActivity: [
    { date: 'Oct 18', sessions: 38, errorsDetected: 82, errorsFixed: 79 },
    { date: 'Oct 19', sessions: 44, errorsDetected: 98, errorsFixed: 94 },
    { date: 'Oct 20', sessions: 32, errorsDetected: 64, errorsFixed: 61 },
    { date: 'Oct 21', sessions: 52, errorsDetected: 112, errorsFixed: 108 },
    { date: 'Oct 22', sessions: 68, errorsDetected: 146, errorsFixed: 141 },
    { date: 'Oct 23', sessions: 74, errorsDetected: 168, errorsFixed: 162 },
    { date: 'Oct 24', sessions: 58, errorsDetected: 120, errorsFixed: 116 },
    { date: 'Oct 25', sessions: 42, errorsDetected: 86, errorsFixed: 84 },
    { date: 'Oct 26', sessions: 48, errorsDetected: 95, errorsFixed: 92 },
    { date: 'Oct 27', sessions: 72, errorsDetected: 154, errorsFixed: 149 },
    { date: 'Oct 28', sessions: 86, errorsDetected: 192, errorsFixed: 186 },
    { date: 'Oct 29', sessions: 91, errorsDetected: 204, errorsFixed: 197 },
    { date: 'Oct 30', sessions: 84, errorsDetected: 180, errorsFixed: 174 },
    { date: 'Oct 31', sessions: 65, errorsDetected: 135, errorsFixed: 131 },
  ],
  languageDistribution: [
    { language: 'Python', sessions: 486, fixes: 472, percentage: 34, color: '#38bdf8' },
    { language: 'TypeScript', sessions: 402, fixes: 390, percentage: 28, color: '#3b82f6' },
    { language: 'Go', sessions: 228, fixes: 219, percentage: 16, color: '#06b6d4' },
    { language: 'Java', sessions: 171, fixes: 162, percentage: 12, color: '#f59e0b' },
    { language: 'Rust', sessions: 86, fixes: 84, percentage: 6, color: '#f97316' },
    { language: 'C++', sessions: 55, fixes: 51, percentage: 4, color: '#8b5cf6' },
  ],
  errorCategoryDistribution: [
    { category: 'Type', count: 1090, percentage: 28, color: '#3b82f6' },
    { category: 'Runtime', count: 934, percentage: 24, color: '#f43f5e' },
    { category: 'Security', count: 700, percentage: 18, color: '#ef4444' },
    { category: 'Logic', count: 545, percentage: 14, color: '#8b5cf6' },
    { category: 'Concurrency', count: 389, percentage: 10, color: '#eab308' },
    { category: 'Syntax', count: 234, percentage: 6, color: '#10b981' },
  ],
  codeQualityMetrics: [
    { metric: 'Regression Prevention', score: 99.4, benchmark: 95.0, trend: 'up' },
    { metric: 'AST Semantic Preservation', score: 98.7, benchmark: 94.0, trend: 'up' },
    { metric: 'Type Safety Score', score: 96.8, benchmark: 92.0, trend: 'up' },
    { metric: 'Security Lint Compliance', score: 97.2, benchmark: 90.0, trend: 'up' },
    { metric: 'Test Suite Coverage Match', score: 94.5, benchmark: 88.0, trend: 'up' },
  ]
};
