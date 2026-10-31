export type ThemeMode = 'dark' | 'light';

export type ErrorSeverity = 'critical' | 'high' | 'medium' | 'low';
export type ErrorCategory = 'Syntax' | 'Type' | 'Runtime' | 'Logic' | 'Security' | 'Performance' | 'Concurrency';
export type SessionStatus = 'fixed' | 'unresolved' | 'investigating';

export interface SupportedLanguage {
  id: string;
  name: string;
  extension: string;
  monacoLanguage: string;
  version: string;
  defaultCode: string;
  sampleErrorCode: string;
}

export interface ErrorLocation {
  file: string;
  line: number;
  column: number;
  endLine?: number;
  endColumn?: number;
}

export interface ChangeExplanation {
  type: 'addition' | 'deletion' | 'modification';
  line: number;
  description: string;
}

export interface DebuggingSession {
  id: string;
  title: string;
  projectName: string;
  projectId?: string;
  language: string;
  errorType: string;
  errorCategory: ErrorCategory;
  severity: ErrorSeverity;
  status: SessionStatus;
  date: string;
  timestamp: string;
  executionTime: string;
  fixAccuracy: number;
  summary: string;
  location: ErrorLocation;
  rootCause: string;
  suggestedSolution: string;
  aiExplanation: string;
  originalCode: string;
  correctedCode: string;
  changes: ChangeExplanation[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  language: string;
  lastModified: string;
  errorCount: number;
  fixedCount: number;
  status: 'active' | 'archived' | 'completed';
  fileCount: number;
  tags: string[];
  totalSessions: number;
}

export interface DailyActivityMetric {
  date: string;
  sessions: number;
  errorsDetected: number;
  errorsFixed: number;
}

export interface LanguageStatMetric {
  language: string;
  sessions: number;
  fixes: number;
  percentage: number;
  color: string;
}

export interface ErrorCategoryMetric {
  category: ErrorCategory;
  count: number;
  percentage: number;
  color: string;
}

export interface QualityMetric {
  metric: string;
  score: number;
  benchmark: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface AnalyticsData {
  totalSessions: number;
  errorsDetected: number;
  errorsFixed: number;
  validationSuccessRate: number;
  averageFixTime: string;
  dailyActivity: DailyActivityMetric[];
  languageDistribution: LanguageStatMetric[];
  errorCategoryDistribution: ErrorCategoryMetric[];
  codeQualityMetrics: QualityMetric[];
}

export interface EditorPreferences {
  fontSize: number;
  tabSize: number;
  minimap: boolean;
  wordWrap: 'on' | 'off';
  lineNumbers: 'on' | 'off' | 'relative';
  bracketPairColorization: boolean;
  autoClosingBrackets: 'always' | 'never';
}

export interface NotificationPreferences {
  emailAlerts: boolean;
  sessionSummaries: boolean;
  securityVulnerabilities: boolean;
  productUpdates: boolean;
  browserNotifications: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: string;
  company: string;
  avatarUrl: string;
  bio: string;
  timezone: string;
  githubUsername?: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
}
