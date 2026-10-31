import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Tabs } from '../components/common/Tabs';
import { useTheme } from '../context/ThemeContext';
import { useNotification } from '../context/NotificationContext';
import { 
  INITIAL_USER_PROFILE, 
  INITIAL_EDITOR_PREFERENCES, 
  INITIAL_NOTIFICATION_PREFERENCES 
} from '../data/mockUser';
import { 
  User, 
  Palette, 
  Code2, 
  Bell, 
  Shield, 
  Save, 
  Check, 
  Sun, 
  Moon,
  Sparkles,
  Key
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { success } = useNotification();
  const [activeTab, setActiveTab] = useState('profile');

  // Profile State
  const [profile, setProfile] = useState(INITIAL_USER_PROFILE);

  // Editor Preferences State
  const [editorPrefs, setEditorPrefs] = useState(INITIAL_EDITOR_PREFERENCES);

  // Notification Preferences State
  const [notifPrefs, setNotifPrefs] = useState(INITIAL_NOTIFICATION_PREFERENCES);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      success('Settings Saved', 'Your developer workspace preferences have been updated.');
    }, 450);
  };

  const settingTabs = [
    { id: 'profile', label: 'User Profile', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'theme', label: 'Theme & Appearance', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'editor', label: 'Editor Preferences', icon: <Code2 className="w-3.5 h-3.5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-3.5 h-3.5" /> },
    { id: 'security', label: 'Security & Access', icon: <Shield className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Platform Settings
            </h1>
            <Badge variant="purple" size="sm">Preferences</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure user credentials, Monaco editor behavior, compiler themes, and alerts.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleSave}
          isLoading={isSaving}
          leftIcon={<Save className="w-3.5 h-3.5" />}
        >
          Save All Changes
        </Button>
      </div>

      {/* Tabs navigation */}
      <Tabs
        tabs={settingTabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* TAB 1: User Profile */}
      {activeTab === 'profile' && (
        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-navy-700/80">
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-500/40 shadow-md"
            />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {profile.fullName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {profile.role} • {profile.company}
              </p>
              <span className="text-[10px] font-mono text-brand-500 mt-1 inline-block">
                ID: {profile.id}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Engineering Role
              </label>
              <input
                type="text"
                value={profile.role}
                onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Company / Organization
              </label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Bio / Mission
              </label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </div>
        </Card>
      )}

      {/* TAB 2: Theme Selection */}
      {activeTab === 'theme' && (
        <Card className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Interface Color Theme
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Choose your preferred visual mode for the dashboard and editor surfaces.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Dark Theme Card */}
            <div
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'border-brand-500 bg-brand-500/10 ring-2 ring-brand-500/30'
                  : 'border-slate-200 dark:border-navy-750 bg-slate-50 dark:bg-navy-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-brand-400" />
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    Deep Charcoal & Navy (Dark)
                  </span>
                </div>
                {theme === 'dark' && <Badge variant="success" size="sm">Active</Badge>}
              </div>
              <div className="h-20 rounded-lg bg-[#0a0e17] border border-[#1e293b] p-2 flex flex-col justify-between text-[10px] text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-brand-400">const fix = true; // Dark palette</div>
              </div>
            </div>

            {/* Light Theme Card */}
            <div
              onClick={() => setTheme('light')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                theme === 'light'
                  ? 'border-brand-500 bg-brand-500/10 ring-2 ring-brand-500/30'
                  : 'border-slate-200 dark:border-navy-750 bg-slate-50 dark:bg-navy-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    Crisp Developer Slate (Light)
                  </span>
                </div>
                {theme === 'light' && <Badge variant="success" size="sm">Active</Badge>}
              </div>
              <div className="h-20 rounded-lg bg-slate-100 border border-slate-300 p-2 flex flex-col justify-between text-[10px] text-slate-600 font-mono">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <div className="text-brand-600">const fix = true; // Light palette</div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* TAB 3: Editor Preferences */}
      {activeTab === 'editor' && (
        <Card className="p-6 space-y-6 text-xs">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Monaco Code Editor Configuration
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Customize typography, indentation, and formatting rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Font Size (px)
              </label>
              <select
                value={editorPrefs.fontSize}
                onChange={(e) => setEditorPrefs({ ...editorPrefs, fontSize: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value={12}>12 px</option>
                <option value={13}>13 px</option>
                <option value={14}>14 px (Recommended)</option>
                <option value={16}>16 px</option>
                <option value={18}>18 px</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Tab Indentation Size
              </label>
              <select
                value={editorPrefs.tabSize}
                onChange={(e) => setEditorPrefs({ ...editorPrefs, tabSize: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value={2}>2 Spaces (Modern Web)</option>
                <option value={4}>4 Spaces (Python / Java)</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-750">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Minimap Sidebar
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Render code outline on right edge
                </span>
              </div>
              <input
                type="checkbox"
                checked={editorPrefs.minimap}
                onChange={(e) => setEditorPrefs({ ...editorPrefs, minimap: e.target.checked })}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-750">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Bracket Pair Colorization
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Colorize matching parenthesis and braces
                </span>
              </div>
              <input
                type="checkbox"
                checked={editorPrefs.bracketPairColorization}
                onChange={(e) => setEditorPrefs({ ...editorPrefs, bracketPairColorization: e.target.checked })}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </div>
          </div>
        </Card>
      )}

      {/* TAB 4: Notification Preferences */}
      {activeTab === 'notifications' && (
        <Card className="p-6 space-y-4 text-xs">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Notification & Dispatch Rules
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Control when the system alerts you regarding compiler analysis and vulnerability patches.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-750">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Email Alerts on Critical Severity
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Send dispatch email when a critical zero-day or memory defect is detected
                </span>
              </div>
              <input
                type="checkbox"
                checked={notifPrefs.emailAlerts}
                onChange={(e) => setNotifPrefs({ ...notifPrefs, emailAlerts: e.target.checked })}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-750">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Security Vulnerability Alerts
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Real-time alerts for SQL injections, SSRF, and buffer overruns
                </span>
              </div>
              <input
                type="checkbox"
                checked={notifPrefs.securityVulnerabilities}
                onChange={(e) => setNotifPrefs({ ...notifPrefs, securityVulnerabilities: e.target.checked })}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-750">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Product & AST Engine Updates
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Notifications regarding new compiler grammar rules and language support
                </span>
              </div>
              <input
                type="checkbox"
                checked={notifPrefs.productUpdates}
                onChange={(e) => setNotifPrefs({ ...notifPrefs, productUpdates: e.target.checked })}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </div>
          </div>
        </Card>
      )}

      {/* TAB 5: Security & API Keys */}
      {activeTab === 'security' && (
        <Card className="p-6 space-y-4 text-xs">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Security Tokens & Access Control
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Phase 1 Mock credentials for CLI and API integration.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Key className="w-4 h-4 text-brand-500" />
                <span>Enterprise Platform Token</span>
              </span>
              <Badge variant="purple" size="sm">Active (Phase 1)</Badge>
            </div>
            <div className="font-mono text-xs p-2.5 rounded bg-white dark:bg-navy-950 border border-slate-200 dark:border-navy-800 text-slate-500">
              aicf_live_9a8f27c390b14e21a8d447f920
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              This token grants access to the deterministic AST analysis compiler sandbox in future roadmap phases.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};
