import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle, compact = false }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={`inline-flex items-center justify-center rounded-sm border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] text-[#333333] dark:text-[#cccccc] hover:bg-[#e8e8e8] dark:hover:bg-[#2d2d2d] transition-colors ${
        compact ? 'w-7 h-7' : 'w-8 h-8'
      }`}
    >
      {theme === 'dark' ? (
        <Sun className="w-3.5 h-3.5 text-[#cca700]" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-[#007acc]" />
      )}
    </button>
  );
}
