import React, { useState, useMemo } from 'react';
import { useDebugging } from '../context/DebuggingContext';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { SearchInput } from '../components/common/SearchInput';
import { 
  History, 
  Clock, 
  ArrowRight, 
  Filter, 
  CheckCircle2, 
  AlertOctagon, 
  ShieldCheck,
  FileDiff,
  Code2
} from 'lucide-react';

export const DebuggingHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { sessions, setActiveSession } = useDebugging();

  const [search, setSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchesSearch =
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.errorType.toLowerCase().includes(search.toLowerCase()) ||
        s.projectName.toLowerCase().includes(search.toLowerCase()) ||
        s.summary.toLowerCase().includes(search.toLowerCase());

      const matchesLang =
        selectedLanguage === 'all' ||
        s.language.toLowerCase() === selectedLanguage.toLowerCase();

      const matchesCat =
        selectedCategory === 'all' || s.errorCategory === selectedCategory;

      const matchesStatus =
        selectedStatus === 'all' || s.status === selectedStatus;

      return matchesSearch && matchesLang && matchesCat && matchesStatus;
    });
  }, [sessions, search, selectedLanguage, selectedCategory, selectedStatus]);

  const uniqueLanguages = Array.from(new Set(sessions.map((s) => s.language)));
  const uniqueCategories = Array.from(new Set(sessions.map((s) => s.errorCategory)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Debugging History & Audit Log
            </h1>
            <Badge variant="purple" size="sm">{sessions.length} Logged Sessions</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Immutable timeline of compiler AST diagnoses, automated fixes, and verification runs.
          </p>
        </div>

        <Link to="/app/workspace">
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Code2 className="w-3.5 h-3.5" />}
          >
            New Debugging Session
          </Button>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 shadow-sm">
        <div className="flex-1 min-w-[240px]">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search sessions by error type, title, project..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            <span>Language:</span>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="all">All Languages</option>
              {uniqueLanguages.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>

          {/* Category filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span>Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="all">All Categories</option>
              {uniqueCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span>Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="all">All Statuses</option>
              <option value="fixed">Fixed</option>
              <option value="investigating">Investigating</option>
              <option value="unresolved">Unresolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* History Table Container */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 dark:bg-navy-900 border-b border-slate-200 dark:border-navy-750 text-slate-600 dark:text-slate-400 uppercase tracking-wider text-[11px] font-semibold">
              <tr>
                <th className="py-3.5 px-4">Session & Error</th>
                <th className="py-3.5 px-4">Language</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Project</th>
                <th className="py-3.5 px-4">Date / Time</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-750/70">
              {filteredSessions.map((s) => {
                const statusBadge = {
                  fixed: <Badge variant="success" size="sm" dot>Fixed</Badge>,
                  unresolved: <Badge variant="error" size="sm" dot>Unresolved</Badge>,
                  investigating: <Badge variant="warning" size="sm" dot>Investigating</Badge>,
                }[s.status];

                return (
                  <tr
                    key={s.id}
                    className="hover:bg-slate-50 dark:hover:bg-navy-800/40 transition-colors group"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white group-hover:text-brand-400 transition-colors line-clamp-1">
                        {s.title}
                      </div>
                      <div className="font-mono text-[11px] text-rose-500 dark:text-rose-400 mt-0.5">
                        {s.errorType} • {s.location.file}:{s.location.line}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge variant="purple" size="sm">{s.language}</Badge>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">
                      {s.errorCategory}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                      {s.projectName}
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {s.date} <span className="text-slate-400">({s.timestamp})</span>
                    </td>

                    <td className="py-3.5 px-4">
                      {statusBadge}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setActiveSession(s);
                            navigate('/app/debugger');
                          }}
                          className="px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-500/10 text-brand-400 hover:bg-brand-500/20 border border-brand-500/20 transition-colors"
                        >
                          Diagnose
                        </button>
                        <button
                          onClick={() => {
                            setActiveSession(s);
                            navigate('/app/comparison');
                          }}
                          className="p-1 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-750 transition-colors"
                          title="View Code Comparison"
                        >
                          <FileDiff className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
