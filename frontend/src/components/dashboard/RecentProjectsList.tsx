import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Project } from '../../types';
import { FolderGit2, ArrowRight, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RecentProjectsListProps {
  projects: Project[];
}

export const RecentProjectsList: React.FC<RecentProjectsListProps> = ({ projects }) => {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400">
            <FolderGit2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Recent Projects
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active repositories connected to AI Code Fixer
            </p>
          </div>
        </div>

        <Link
          to="/app/projects"
          className="text-xs font-semibold text-brand-500 hover:text-brand-400 flex items-center gap-1 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-2.5">
        {projects.slice(0, 4).map((project) => (
          <Link
            key={project.id}
            to={`/app/projects`}
            className="block p-3 rounded-lg border border-slate-200/80 dark:border-navy-750 bg-slate-50/50 dark:bg-navy-800/40 hover:bg-slate-100 dark:hover:bg-navy-750/70 hover:border-brand-500/40 transition-all group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-brand-400 transition-colors">
                    {project.name}
                  </h4>
                  <Badge variant="purple" size="sm">{project.language}</Badge>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 text-xs">
                {project.errorCount > 0 ? (
                  <span className="flex items-center gap-1 text-rose-500 dark:text-rose-400 text-[11px] font-medium">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{project.errorCount} open</span>
                  </span>
                ) : (
                  <span className="text-emerald-500 dark:text-emerald-400 text-[11px] font-medium">
                    Clean
                  </span>
                )}
                <span className="text-slate-400 text-[10px] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{project.lastModified}</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
};
