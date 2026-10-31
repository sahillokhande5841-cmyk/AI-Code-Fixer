import React, { useState, useMemo } from 'react';
import { useDebugging } from '../context/DebuggingContext';
import { useOutletContext, Link } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { SearchInput } from '../components/common/SearchInput';
import { 
  FolderGit2, 
  Plus, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  FileCode2, 
  ArrowRight,
  Filter,
  Sparkles
} from 'lucide-react';

interface DashboardOutletContext {
  openCreateProjectModal: () => void;
}

export const ProjectsPage: React.FC = () => {
  const { openCreateProjectModal } = useOutletContext<DashboardOutletContext>();
  const { projects } = useDebugging();

  const [search, setSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchesLang =
        selectedLanguage === 'all' ||
        p.language.toLowerCase() === selectedLanguage.toLowerCase();

      const matchesStatus =
        selectedStatus === 'all' || p.status === selectedStatus;

      return matchesSearch && matchesLang && matchesStatus;
    });
  }, [projects, search, selectedLanguage, selectedStatus]);

  const uniqueLanguages = Array.from(new Set(projects.map((p) => p.language)));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Project Management
            </h1>
            <Badge variant="info" size="sm">{projects.length} Total Repositories</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monitor attached code repositories, tracked bug counts, and zero-regression health.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={openCreateProjectModal}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Create Project
        </Button>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-navy-850 border border-slate-200 dark:border-navy-700 shadow-sm">
        <div className="flex-1 min-w-[240px]">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search projects by name, description, tags..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language Filter */}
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

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span>Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <Card className="p-12 text-center">
          <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No projects matched your criteria
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try adjusting your search keywords or resetting filters.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch('');
              setSelectedLanguage('all');
              setSelectedStatus('all');
            }}
            className="mt-4"
          >
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => {
            const statusBadge = {
              active: <Badge variant="success" size="sm" dot>Active</Badge>,
              completed: <Badge variant="info" size="sm">Completed</Badge>,
              archived: <Badge variant="neutral" size="sm">Archived</Badge>,
            }[project.status];

            return (
              <Card
                key={project.id}
                className="p-5 flex flex-col justify-between hover:border-brand-500/40 hover:shadow-glow transition-all group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400 border border-brand-500/20 group-hover:scale-105 transition-transform">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-brand-400 transition-colors">
                          {project.name}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400">
                          {project.language}
                        </span>
                      </div>
                    </div>
                    {statusBadge}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-navy-700/60"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Meta stats bar */}
                  <div className="grid grid-cols-3 gap-2 py-2.5 border-t border-slate-100 dark:border-navy-750 text-[11px] text-center">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Files</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {project.fileCount}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Fixed</span>
                      <span className="font-semibold text-emerald-500 dark:text-emerald-400">
                        {project.fixedCount}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Open Bugs</span>
                      <span className={`font-semibold ${project.errorCount > 0 ? 'text-rose-500' : 'text-slate-400'}`}>
                        {project.errorCount}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-navy-750 text-xs">
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{project.lastModified}</span>
                    </span>

                    <Link
                      to="/app/workspace"
                      className="inline-flex items-center gap-1 font-semibold text-brand-500 hover:text-brand-400 text-xs"
                    >
                      <span>Open Workspace</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
