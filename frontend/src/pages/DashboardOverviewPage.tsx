import React from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { StatCard } from '../components/common/StatCard';
import { ActivityChart } from '../components/dashboard/ActivityChart';
import { LanguageChart } from '../components/dashboard/LanguageChart';
import { RecentProjectsList } from '../components/dashboard/RecentProjectsList';
import { RecentActivityList } from '../components/dashboard/RecentActivityList';
import { QuickActions } from '../components/dashboard/QuickActions';
import { Button } from '../components/common/Button';
import { useDebugging } from '../context/DebuggingContext';
import { MOCK_ANALYTICS } from '../data/mockAnalytics';
import { INITIAL_USER_PROFILE } from '../data/mockUser';
import { 
  Bug, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  Code2, 
  FolderPlus,
  ArrowRight
} from 'lucide-react';

interface DashboardOutletContext {
  openCreateProjectModal: () => void;
}

export const DashboardOverviewPage: React.FC = () => {
  const { openCreateProjectModal } = useOutletContext<DashboardOutletContext>();
  const { sessions, projects } = useDebugging();

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-brand-900/80 via-navy-900 to-navy-850 border border-brand-500/30 shadow-xl overflow-hidden text-white">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-600/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold mb-2 border border-brand-500/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Phase 1 Architecture Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {INITIAL_USER_PROFILE.fullName}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Autonomous AST compiler is monitoring 8 repositories. 96.2% zero-regression fix rate across all test suites.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openCreateProjectModal}
              className="inline-flex items-center justify-center font-medium rounded-lg text-xs gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 transition-colors"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              <span>New Project</span>
            </button>
            <Link to="/app/workspace">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Code2 className="w-3.5 h-3.5" />}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Launch Workspace
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Core Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Debugging Sessions"
          value={MOCK_ANALYTICS.totalSessions.toLocaleString()}
          change="+18.4%"
          changeType="positive"
          subtext="vs last 30 days"
          icon={<Activity className="w-5 h-5 text-brand-400" />}
          iconBgColor="bg-brand-500/10 border-brand-500/20"
        />

        <StatCard
          title="Errors Detected"
          value={MOCK_ANALYTICS.errorsDetected.toLocaleString()}
          change="+12.3%"
          changeType="neutral"
          subtext="across 8 repos"
          icon={<Bug className="w-5 h-5 text-rose-400" />}
          iconBgColor="bg-rose-500/10 border-rose-500/20"
        />

        <StatCard
          title="Errors Fixed"
          value={MOCK_ANALYTICS.errorsFixed.toLocaleString()}
          change="+14.8%"
          changeType="positive"
          subtext="AST auto-patches"
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-400" />}
          iconBgColor="bg-emerald-500/10 border-emerald-500/20"
        />

        <StatCard
          title="Successful Validations"
          value={`${MOCK_ANALYTICS.validationSuccessRate}%`}
          change="+2.1%"
          changeType="positive"
          subtext="Zero-regression rate"
          icon={<ShieldCheck className="w-5 h-5 text-violet-400" />}
          iconBgColor="bg-violet-500/10 border-violet-500/20"
        />
      </div>

      {/* Quick Action Buttons */}
      <QuickActions onCreateProject={openCreateProjectModal} />

      {/* Charts Section: Activity (Area) and Languages (Donut) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityChart data={MOCK_ANALYTICS.dailyActivity} />
        </div>
        <div className="lg:col-span-1">
          <LanguageChart data={MOCK_ANALYTICS.languageDistribution} />
        </div>
      </div>

      {/* Lists Section: Recent Projects & Recent Debugging Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentProjectsList projects={projects} />
        <RecentActivityList sessions={sessions} />
      </div>
    </div>
  );
};
