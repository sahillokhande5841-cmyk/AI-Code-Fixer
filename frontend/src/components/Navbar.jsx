import { Link, useLocation } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ theme, onToggleTheme }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 h-11 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#e8e8e8] dark:bg-[#181818]">
      <div className="h-full max-w-6xl mx-auto px-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-sm bg-[#007acc] flex items-center justify-center text-white">
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-xs tracking-tight text-[#1e1e1e] dark:text-[#cccccc]">
            AI Code Fixer
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            to="/"
            className={`px-2.5 py-1 rounded-sm text-xs font-medium transition-colors ${
              isHome
                ? 'bg-white dark:bg-[#2d2d2d] text-[#1e1e1e] dark:text-white border border-[#d4d4d4] dark:border-[#3c3c3c]'
                : 'text-[#555555] dark:text-[#999999] hover:text-[#1e1e1e] dark:hover:text-white'
            }`}
          >
            Home
          </Link>

          <Link
            to="/editor"
            className="px-2.5 py-1 rounded-sm text-xs font-medium text-[#555555] dark:text-[#999999] hover:text-[#1e1e1e] dark:hover:text-white transition-colors"
          >
            Editor
          </Link>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />

          <Link
            to="/editor"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-medium bg-[#007acc] hover:bg-[#0062a3] text-white transition-colors"
          >
            <span>Open Editor</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
