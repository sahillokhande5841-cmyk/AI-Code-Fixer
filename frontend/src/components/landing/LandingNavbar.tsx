import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../common/Button';
import { 
  TerminalSquare, 
  Sun, 
  Moon, 
  ArrowRight
} from 'lucide-react';

export const LandingNavbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="h-20 border-b border-slate-200/80 dark:border-navy-750/80 bg-white/70 dark:bg-navy-950/70 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-violet-500 flex items-center justify-center text-white shadow-glow">
            <TerminalSquare className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              AI Code Fixer
            </span>
            <span className="text-[10px] font-mono text-brand-500 font-semibold tracking-wider uppercase">
              Autonomous Debugger
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <a href="#features" className="hover:text-brand-500 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-brand-500 transition-colors">How It Works</a>
          <a href="#languages" className="hover:text-brand-500 transition-colors">Supported Languages</a>
        </div>

        {/* Right CTA & Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          <Link to="/login" className="hidden sm:inline-flex">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>

          <Link to="/app/overview">
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Launch Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};
