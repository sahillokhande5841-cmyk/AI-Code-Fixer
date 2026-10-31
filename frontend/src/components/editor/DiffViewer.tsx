import React, { useState } from 'react';
import { DiffEditor } from '@monaco-editor/react';
import { useTheme } from '../../context/ThemeContext';
import { DebuggingSession } from '../../types';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { 
  Columns, 
  Rows, 
  Copy, 
  Check, 
  Sparkles, 
  FileDiff,
  Info,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

interface DiffViewerProps {
  session: DebuggingSession;
  onApplyFix?: () => void;
  height?: string;
}

export const DiffViewer: React.FC<DiffViewerProps> = ({
  session,
  onApplyFix,
  height = '500px',
}) => {
  const { theme } = useTheme();
  const { success } = useNotification();
  const [isSideBySide, setIsSideBySide] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(session.correctedCode);
    setCopied(true);
    success('Copied', 'Corrected code copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  const monacoLang = session.language.toLowerCase() === 'python' ? 'python' :
                     session.language.toLowerCase() === 'typescript' ? 'typescript' :
                     session.language.toLowerCase() === 'javascript' ? 'javascript' :
                     session.language.toLowerCase() === 'go' ? 'go' :
                     session.language.toLowerCase() === 'rust' ? 'rust' :
                     session.language.toLowerCase() === 'java' ? 'java' :
                     session.language.toLowerCase() === 'c++' ? 'cpp' : 'typescript';

  return (
    <div className="flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 shadow-md">
      {/* Top Diff Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 dark:bg-navy-850 border-b border-slate-200 dark:border-navy-700">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <FileDiff className="w-4 h-4 text-brand-500" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Code Comparison & Diff
            </span>
          </div>

          <Badge variant="purple" size="sm">
            {session.language}
          </Badge>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            Fix Accuracy: <span className="font-semibold text-emerald-500 dark:text-emerald-400">{session.fixAccuracy}%</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Split / Inline Toggle */}
          <div className="flex items-center bg-slate-200 dark:bg-navy-800 rounded-lg p-0.5 border border-slate-300 dark:border-navy-700">
            <button
              onClick={() => setIsSideBySide(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                isSideBySide
                  ? 'bg-white dark:bg-navy-700 text-brand-600 dark:text-brand-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Side-by-side</span>
            </button>
            <button
              onClick={() => setIsSideBySide(false)}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                !isSideBySide
                  ? 'bg-white dark:bg-navy-700 text-brand-600 dark:text-brand-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Rows className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Inline</span>
            </button>
          </div>

          {/* Copy Button */}
          <Button
            size="sm"
            variant="outline"
            onClick={handleCopy}
            leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {copied ? 'Copied' : 'Copy Fix'}
          </Button>

          {/* Apply Fix Button */}
          {onApplyFix && (
            <Button
              size="sm"
              variant="primary"
              onClick={onApplyFix}
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
            >
              Apply Fix to Editor
            </Button>
          )}
        </div>
      </div>

      {/* Side-by-side header banner */}
      <div className="grid grid-cols-2 bg-slate-100 dark:bg-navy-950 border-b border-slate-200 dark:border-navy-750 text-xs font-semibold">
        <div className="px-4 py-1.5 text-rose-500 dark:text-rose-400 border-r border-slate-200 dark:border-navy-750 flex items-center justify-between">
          <span>ORIGINAL CODE (With Error)</span>
          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-rose-500/10">Before</span>
        </div>
        <div className="px-4 py-1.5 text-emerald-500 dark:text-emerald-400 flex items-center justify-between">
          <span>CORRECTED CODE (AI Verified)</span>
          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/10">After</span>
        </div>
      </div>

      {/* Monaco Diff Editor */}
      <div className="relative w-full" style={{ height }}>
        <DiffEditor
          height="100%"
          language={monacoLang}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          original={session.originalCode}
          modified={session.correctedCode}
          options={{
            renderSideBySide: isSideBySide,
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
          loading={
            <div className="flex items-center justify-center h-full text-xs text-slate-500">
              Loading Diff Comparison...
            </div>
          }
        />
      </div>

      {/* Explanation of Modifications Breakdown */}
      <div className="p-4 bg-slate-50 dark:bg-navy-850 border-t border-slate-200 dark:border-navy-700">
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-4 h-4 text-brand-500" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Explanation of Code Modifications ({session.changes.length} changes detected)
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {session.changes.map((ch, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs flex items-start gap-2.5"
            >
              <div className="mt-0.5 shrink-0">
                {ch.type === 'addition' ? (
                  <Badge variant="success" size="sm">+ Line {ch.line}</Badge>
                ) : ch.type === 'deletion' ? (
                  <Badge variant="error" size="sm">- Line {ch.line}</Badge>
                ) : (
                  <Badge variant="info" size="sm">~ Line {ch.line}</Badge>
                )}
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {ch.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
