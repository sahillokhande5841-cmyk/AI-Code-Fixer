import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useNotification } from '../context/NotificationContext';
import { 
  Menu, 
  Sun, 
  Moon, 
  Bell, 
  Search, 
  Sparkles, 
  User, 
  LogOut, 
  Settings as SettingsIcon,
  Code2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { Dropdown } from '../components/common/Dropdown';
import { Button } from '../components/common/Button';
import { Link, useNavigate } from 'react-router-dom';
import { INITIAL_USER_PROFILE } from '../data/mockUser';

interface HeaderProps {
  onOpenMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const { info, success } = useNotification();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const notificationsList = [
    {
      id: '1',
      title: 'Fix Verified in E-Commerce Core',
      desc: 'Null safety patch passed all 12 test assertions.',
      time: '5m ago',
      type: 'success',
    },
    {
      id: '2',
      title: 'Potential Memory Leak Detected',
      desc: 'High memory accumulation in Go worker routine.',
      time: '1h ago',
      type: 'warning',
    },
    {
      id: '3',
      title: 'Zero-Regression Check Completed',
      desc: 'FastAPI compound yield rates benchmark passed.',
      time: '3h ago',
      type: 'success',
    },
  ];

  const userMenuItems = [
    {
      id: 'profile',
      label: 'Signed in as ' + INITIAL_USER_PROFILE.fullName,
      disabled: true,
    },
    {
      id: 'div1',
      label: '',
      divider: true,
    },
    {
      id: 'workspace',
      label: 'Code Workspace',
      icon: <Code2 className="w-4 h-4" />,
      onClick: () => navigate('/app/workspace'),
    },
    {
      id: 'settings',
      label: 'Account & Preferences',
      icon: <SettingsIcon className="w-4 h-4" />,
      onClick: () => navigate('/app/settings'),
    },
    {
      id: 'div2',
      label: '',
      divider: true,
    },
    {
      id: 'logout',
      label: 'Sign Out',
      icon: <LogOut className="w-4 h-4" />,
      danger: true,
      onClick: () => {
        info('Signed Out', 'You have been logged out from session.');
        navigate('/login');
      },
    },
  ];

  return (
    <header className="h-16 px-4 lg:px-8 border-b border-slate-200 dark:border-navy-750 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between gap-4">
      {/* Left Mobile Menu & Global Search */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full hidden sm:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search code sessions, projects, error types (Ctrl + K)..."
            className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-colors"
          />
        </div>
      </div>

      {/* Right Toolbar Controls */}
      <div className="flex items-center gap-2.5">
        {/* Quick Launch Workspace Button */}
        <Link to="/app/workspace" className="hidden sm:inline-flex">
          <Button
            size="xs"
            variant="outline"
            leftIcon={<Code2 className="w-3.5 h-3.5 text-brand-500" />}
          >
            Workspace
          </Button>
        </Link>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-navy-700"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-700" />
          )}
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-navy-700"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-white dark:ring-navy-900" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-navy-700/80 mb-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Notifications
                </span>
                <span className="text-[10px] text-brand-500 font-semibold cursor-pointer hover:underline" onClick={() => success('Marked', 'All notifications marked as read')}>
                  Mark all read
                </span>
              </div>

              <div className="space-y-2">
                {notificationsList.map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-navy-800/60 border border-slate-100 dark:border-navy-700/60 text-xs flex items-start gap-2.5"
                  >
                    {n.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-slate-100 text-[11px] truncate">
                        {n.title}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
                        {n.desc}
                      </p>
                      <span className="text-[9px] text-slate-400 font-mono mt-1 block">
                        {n.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-5 w-px bg-slate-200 dark:bg-navy-750 mx-1" />

        {/* User Profile Dropdown */}
        <Dropdown
          trigger={
            <div className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">
              <img
                src={INITIAL_USER_PROFILE.avatarUrl}
                alt={INITIAL_USER_PROFILE.fullName}
                className="w-7 h-7 rounded-lg object-cover ring-1 ring-brand-500/30"
              />
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-none">
                  {INITIAL_USER_PROFILE.fullName}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                  {INITIAL_USER_PROFILE.role}
                </span>
              </div>
            </div>
          }
          items={userMenuItems}
        />
      </div>
    </header>
  );
};
