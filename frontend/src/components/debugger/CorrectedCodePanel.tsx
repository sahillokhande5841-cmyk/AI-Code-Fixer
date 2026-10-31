import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { Button } from '../common/Button';
import { Copy, Check, Sparkles, Code2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CorrectedCodePanelProps {
  code: string;
  language: string;
  onApply?: () => void;
  comparisonLink?: string;
}

export const CorrectedCodePanel: React.FC<CorrectedCodePanelProps> = ({
  code,
  language,
  onApply,
  comparisonLink = '/app/comparison',
}) => {
  const { theme } = useTheme();
  const { success } = useNotification();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    success('Copied to Clipboard', 'Corrected code snippet copied.');
    setTimeout(() => setCopied(false), 2000);
  };

  const monacoLang = language.toLowerCase() === 'python' ? 'python' :
                     language.toLowerCase() === 'typescript' ? 'typescript' :
                     language.toLowerCase() === 'javascript' ? 'javascript' :
                     language.toLowerCase() === 'go' ? 'go' :
                     language.toLowerCase() === 'rust' ? 'rust' :
                     language.toLowerCase() === 'java' ? 'java' :
                     language.toLowerCase() === 'c++' ? 'cpp' : 'typescript';

  return (
    <div className="flex flex-col rounded-xl overflow-hidden border border-emerald-500/30 bg-white dark:bg-navy-900 shadow-lg">
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-emerald-500/5 dark:bg-emerald-950/20 border-b border-emerald-500/20">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-emerald-500/20 text-emerald-400">
            <Code2 className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            AI Corrected Code Panel
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Verified Clean
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="xs"
            variant="ghost"
            onClick={handleCopy}
            leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {copied ? 'Copied' : 'Copy Code'}
          </Button>

          {comparisonLink && (
            <Link to={comparisonLink}>
              <Button
                size="xs"
                variant="outline"
                rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                View Full Diff
              </Button>
            </Link>
          )}

          {onApply && (
            <Button
              size="xs"
              variant="primary"
              onClick={onApply}
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
            >
              Apply Fix
            </Button>
          )}
        </div>
      </div>

      {/* Monaco Code Surface */}
      <div className="relative w-full h-[320px]">
        <Editor
          height="100%"
          language={monacoLang}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          value={code}
          options={{
            readOnly: true,
            fontSize: 13,
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            lineNumbers: 'on',
            automaticLayout: true,
            padding: { top: 10, bottom: 10 },
          }}
        />
      </div>
    </div>
  );
};
