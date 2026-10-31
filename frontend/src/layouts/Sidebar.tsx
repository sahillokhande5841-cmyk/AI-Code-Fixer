import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Code2, 
  Sparkles, 
  FolderGit2, 
  History, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  TerminalSquare,
  ShieldCheck,
  FileDiff
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}) => {
  const navItems = [
    {
      to: '/app/overview',
      label: 'Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      to: '/app/workspace',
      label: 'Code Workspace',
      icon: <Code2 className="w-4 h-4" />,
      badge: 'Monaco',
    },
    {
      to: '/app/debugger',
      label: 'AI Debugger',
      icon: <Sparkles className="w-4 h-4" />,
      badge: 'Live',
      badgeVariant: 'purple' as const,
    },
    {
      to: '/app/comparison',
      label: 'Code Comparison',
      icon: <FileDiff className="w-4 h-4" />,
    },
    {
      to: '/app/projects',
      label: 'My Projects',
      icon: <FolderGit2 className="w-4 h-4" />,
    },
    {
      to: '/app/history',
      label: 'Debugging History',
      icon: <History className="w-4 h-4" />,
    },
    {
      to: '/app/analytics',
      label: 'Analytics',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      to: '/app/settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-navy-900 border-r border-slate-200 dark:border-navy-750 transition-all duration-300">
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-navy-750">
        <Link to="/app/overview" className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-violet-500 flex items-center justify-center text-white shadow-glow shrink-0">
            <TerminalSquare className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white truncate">
                AI Code Fixer
              </span>
              <span className="text-[10px] font-mono text-brand-500 dark:text-brand-400 font-semibold tracking-wider uppercase">
                Enterprise v1.0
              </span>
            </div>
          )}
        </Link>

        {/* Collapse button on desktop */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        <div className="px-2 mb-2">
          {!isCollapsed && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              Navigation
            </span>
          )}
        </div>

        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800'
              } ${isCollapsed ? 'justify-center px-2' : ''}`
            }
            title={isCollapsed ? item.label : undefined}
          >
            <span className="shrink-0">{item.icon}</span>
            {!isCollapsed && (
              <span className="flex-1 truncate">{item.label}</span>
            )}
            {!isCollapsed && item.badge && (
              <Badge variant={item.badgeVariant || 'info'} size="sm">
                {item.badge}
              </Badge>
            )}
          </NavLink>
        ))}
      </div>

      {/* Footer System Status Card */}
      {!isCollapsed && (
        <div className="p-3 mx-3 mb-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200/80 dark:border-navy-700/80 text-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>AST Engine Status</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
            Parser operational • 0 reported AST regressions
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-300 ease-in-out ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-y-0 left-0 w-64 max-w-full z-10 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
