import { useState, useEffect } from 'react';
import { DiffEditor } from '@monaco-editor/react';
import { CheckCircle2, Columns, List, Copy, Check, Download } from 'lucide-react';
import IssueCard from './IssueCard.jsx';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

function computeLineDiff(originalCode, fixedCode) {
  const origLines = originalCode.split('\n');
  const fixedLines = fixedCode.split('\n');
  const maxLen = Math.max(origLines.length, fixedLines.length);
  const rows = [];

  for (let i = 0; i < maxLen; i += 1) {
    const orig = origLines[i];
    const fixed = fixedLines[i];
    const changed = orig !== fixed;
    rows.push({
      line: i + 1,
      orig: orig ?? '',
      fixed: fixed ?? '',
      changed,
    });
  }
  return rows;
}

export default function ResultPanel({
  result,
  theme,
  onCopyFixed,
  onDownloadFixed,
  copied,
}) {
  const [viewMode, setViewMode] = useState('diff'); // 'diff' | 'split'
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
    LANGUAGE_OPTIONS.find((l) => l.id === result.language) || LANGUAGE_OPTIONS[0];
  const diffRows = computeLineDiff(result.originalCode, result.fixedCode);

  return (
    <section className="space-y-6">
      {/* Summary Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Analysis Complete — {result.issueCount}{' '}
              {result.issueCount === 1 ? 'Issue' : 'Issues'} Detected
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Language: <span className="font-mono">{langInfo.label}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('diff')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
                viewMode === 'diff'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Monaco Diff</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors ${
                viewMode === 'split'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Side-by-Side</span>
            </button>
          </div>

          {onCopyFixed && (
            <button
              type="button"
              onClick={onCopyFixed}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Fixed Code</span>
                </>
              )}
            </button>
          )}

          {onDownloadFixed && (
            <button
              type="button"
              onClick={onDownloadFixed}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          )}
        </div>
      </div>

      {/* Code Comparison */}
      {viewMode === 'diff' ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-zinc-900">
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-medium">
            <div className="px-4 py-2 text-rose-600 dark:text-rose-400 md:border-r border-zinc-200 dark:border-zinc-800">
              Original Code
            </div>
            <div className="px-4 py-2 text-emerald-600 dark:text-emerald-400 border-t md:border-t-0 border-zinc-200 dark:border-zinc-800">
              Fixed Code
            </div>
          </div>

          <div className="h-[340px] w-full">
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
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Original Code */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-rose-600 dark:text-rose-400">
              Original Code
            </div>
            <pre className="p-3 overflow-x-auto text-xs font-mono leading-relaxed">
              {diffRows.map((row) => (
                <div
                  key={`orig-${row.line}`}
                  className={`px-2 py-0.5 rounded ${
                    row.changed
                      ? 'bg-rose-500/10 text-rose-800 dark:text-rose-300'
                      : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <span className="inline-block w-7 select-none text-zinc-400">
                    {row.line}
                  </span>
                  <span>{row.orig || ' '}</span>
                </div>
              ))}
            </pre>
          </div>

          {/* Fixed Code */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Fixed Code
            </div>
            <pre className="p-3 overflow-x-auto text-xs font-mono leading-relaxed">
              {diffRows.map((row) => (
                <div
                  key={`fixed-${row.line}`}
                  className={`px-2 py-0.5 rounded ${
                    row.changed
                      ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                      : 'text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <span className="inline-block w-7 select-none text-zinc-400">
                    {row.line}
                  </span>
                  <span>{row.fixed || ' '}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      )}

      {/* Detected Issues List */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Detected Errors &amp; Explanations ({result.issueCount})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {result.issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      </div>
    </section>
  );
}
