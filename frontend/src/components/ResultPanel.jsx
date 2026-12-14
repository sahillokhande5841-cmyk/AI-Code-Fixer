import { useState, useEffect } from 'react';
import Editor, { DiffEditor } from '@monaco-editor/react';
import { Copy, Check, Download, Loader2, GitCompare, Code2 } from 'lucide-react';
import IssueCard from './IssueCard.jsx';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

export default function ResultPanel({
  result,
  isLoading,
  theme,
  onCopyFixed,
  onDownloadFixed,
  copied,
}) {
  const [activeTab, setActiveTab] = useState('diff'); // 'diff' | 'fixed'
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const langInfo =
    LANGUAGE_OPTIONS.find((l) => l.id === result?.language) || LANGUAGE_OPTIONS[0];

  return (
    <section className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181b] overflow-hidden shadow-sm">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
            Fixed Code
          </span>

          {/* Segmented Tab Switch */}
          <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#0f1115] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('diff')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'diff'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <GitCompare className="w-3 h-3" />
              <span>Diff</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('fixed')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'fixed'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>Fixed Code</span>
            </button>
          </div>
        </div>

        {/* Copy & Download */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onCopyFixed}
            disabled={!result || isLoading}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#0f1115] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadFixed}
            disabled={!result || isLoading}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#0f1115] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Output Area (~280px tall) */}
      <div className="h-[280px] w-full bg-white dark:bg-[#0f1115] relative">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <Loader2 className="w-6 h-6 text-emerald-500 animate-spin" />
            <span>Analyzing code...</span>
          </div>
        ) : !result ? (
          <div className="h-full flex items-center justify-center px-6 text-center">
            <p className="text-xs sm:text-sm text-zinc-400 dark:text-zinc-500">
              The fixed code and diff will be displayed here.
            </p>
          </div>
        ) : activeTab === 'diff' ? (
          <DiffEditor
            height="100%"
            language={langInfo.monacoLang}
            theme={theme === 'dark' ? 'vs-dark' : 'light'}
            original={result.originalCode}
            modified={result.fixedCode}
            options={{
              readOnly: true,
              renderSideBySide: isDesktop,
              fontSize: 13,
              fontFamily: '"JetBrains Mono", Consolas, monospace',
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              automaticLayout: true,
            }}
          />
        ) : (
          <Editor
            height="100%"
            language={langInfo.monacoLang}
            theme={theme === 'dark' ? 'vs-dark' : 'light'}
            value={result.fixedCode}
            options={{
              readOnly: true,
              fontSize: 13,
              fontFamily: '"JetBrains Mono", Consolas, monospace',
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              lineNumbers: 'on',
              automaticLayout: true,
              padding: { top: 12, bottom: 12 },
            }}
          />
        )}
      </div>

      {/* Bottom Box: What I Changed */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
            What I Changed
          </h3>
          {result && (
            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              {result.issueCount} {result.issueCount === 1 ? 'issue' : 'issues'} detected
            </span>
          )}
        </div>

        <div className="max-h-44 overflow-y-auto pr-1 space-y-2">
          {!result ? (
            <p className="text-xs text-zinc-400 dark:text-zinc-500 py-3 text-center">
              A summary of the fixes will appear here.
            </p>
          ) : (
            result.issues.map((issue) => <IssueCard key={issue.id} issue={issue} />)
          )}
        </div>
      </div>
    </section>
  );
}
