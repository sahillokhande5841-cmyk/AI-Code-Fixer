import { useRef } from 'react';
import Editor from '@monaco-editor/react';
import { FileCode2, Upload } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

export default function CodeEditor({
  language,
  onLanguageChange,
  code,
  onCodeChange,
  errorContext,
  onErrorContextChange,
  onLoadSample,
  isLoading,
  theme,
}) {
  const fileInputRef = useRef(null);
  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.id === language) || LANGUAGE_OPTIONS[0];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    const matchedLang = LANGUAGE_OPTIONS.find((item) => item.ext === ext);
    if (matchedLang && matchedLang.id !== language) {
      onLanguageChange(matchedLang.id, false);
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = typeof event.target?.result === 'string' ? event.target.result : '';
      onCodeChange(text);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const lineCount = code ? code.split('\n').length : 0;

  return (
    <section className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181b] overflow-hidden shadow-sm">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70">
        <div className="flex items-center gap-2.5">
          <label
            htmlFor="language-select"
            className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
          >
            Programming language to fix
          </label>
          <select
            id="language-select"
            value={language}
            disabled={isLoading}
            onChange={(e) => onLanguageChange(e.target.value, true)}
            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-[#0f1115] border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 cursor-pointer disabled:opacity-50"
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
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#0f1115] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors"
        >
          <FileCode2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Sample Code</span>
        </button>
      </div>

      {/* Monaco Editor Area */}
      <div className="relative h-[350px] w-full bg-white dark:bg-[#0f1115]">
        {!code && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6">
            <p className="text-xs sm:text-sm font-mono text-zinc-400 dark:text-zinc-500">
              Your broken code here
            </p>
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
              Loading editor...
            </div>
          }
        />
      </div>

      {/* Bottom Strip: Upload + Line/Char Count */}
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-xs">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".py,.java,.cpp,.c,.js"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Have a file? Upload</span>
          </button>
        </div>

        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {lineCount} lines • {code.length} chars
        </span>
      </div>

      {/* Optional Error Context Textarea */}
      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#18181b]">
        <label
          htmlFor="error-context"
          className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
        >
          Error Message / Additional Instructions (Optional)
        </label>
        <textarea
          id="error-context"
          rows={2}
          value={errorContext}
          onChange={(e) => onErrorContextChange(e.target.value)}
          placeholder="Paste compiler traceback or describe what went wrong..."
          className="w-full px-3 py-2 rounded-lg text-xs font-mono bg-zinc-50 dark:bg-[#0f1115] border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 resize-none"
        />
      </div>
    </section>
  );
}
