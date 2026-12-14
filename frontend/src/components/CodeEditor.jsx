import Editor from '@monaco-editor/react';
import { Code2, FileCode2, Sparkles, Trash2, Loader2 } from 'lucide-react';

export const LANGUAGE_OPTIONS = [
  { id: 'python', label: 'Python', monacoLang: 'python', ext: 'py' },
  { id: 'java', label: 'Java', monacoLang: 'java', ext: 'java' },
  { id: 'cpp', label: 'C++', monacoLang: 'cpp', ext: 'cpp' },
  { id: 'javascript', label: 'JavaScript', monacoLang: 'javascript', ext: 'js' },
  { id: 'c', label: 'C', monacoLang: 'c', ext: 'c' },
];

export default function CodeEditor({
  language,
  onLanguageChange,
  code,
  onCodeChange,
  onLoadSample,
  onClear,
  onFixCode,
  isLoading,
  theme,
}) {
  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.id === language) || LANGUAGE_OPTIONS[0];

  return (
    <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <label htmlFor="language-select" className="sr-only">
              Programming Language
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onLoadSample}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors"
          >
            <FileCode2 className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span>Sample Code</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            disabled={isLoading || !code}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            onClick={onFixCode}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-60 transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fix Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Monaco Editor Surface */}
      <div className="relative h-[360px] w-full">
        {!code && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6">
            <div className="text-center max-w-sm rounded-lg bg-white/85 dark:bg-zinc-950/85 border border-zinc-200 dark:border-zinc-800 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Editor is empty
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                Paste your {currentLang.label} code here or click{' '}
                <span className="font-semibold text-violet-600 dark:text-violet-400">
                  Sample Code
                </span>{' '}
                to test.
              </p>
            </div>
          </div>
        )}

        <Editor
          height="100%"
          language={currentLang.monacoLang}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          value={code}
          onChange={(val) => onCodeChange(val ?? '')}
          options={{
            fontSize: 13.5,
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            lineNumbers: 'on',
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 12, bottom: 12 },
          }}
          loading={
            <div className="flex items-center justify-center h-full text-xs text-zinc-500">
              Loading code editor...
            </div>
          }
        />
      </div>

      {/* Footer status */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
        <span>
          {currentLang.label} (.{currentLang.ext})
        </span>
        <span>
          {code ? `${code.split('\n').length} lines • ${code.length} chars` : '0 lines'}
        </span>
      </div>
    </section>
  );
}
