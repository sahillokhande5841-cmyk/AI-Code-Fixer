import { Link, useLocation } from 'react-router-dom';
import { Terminal, Code2, Menu } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ theme, onToggleTheme, onToggleSidebar, showSidebarToggle = false }) {
  const location = useLocation();
  const isEditor = location.pathname === '/editor';

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {showSidebarToggle && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Toggle history sidebar"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}

          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 dark:bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-white dark:text-emerald-400">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-zinc-100">
              AI Code Fixer
            </span>
          </Link>
        </div>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              location.pathname === '/'
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            Home
          </Link>

          <Link
            to="/editor"
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isEditor
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            Editor
          </Link>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          {!isEditor && (
            <Link
              to="/editor"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Try It</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
