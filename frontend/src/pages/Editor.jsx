import { useState, useRef } from 'react';
import { AlertCircle, Loader2, Sparkles, Trash2 } from 'lucide-react';
import CodeEditor from '../components/CodeEditor.jsx';
import ResultPanel from '../components/ResultPanel.jsx';
import {
  fixCode,
  LANGUAGE_OPTIONS,
  SAMPLE_CODE_BY_LANGUAGE,
} from '../services/mockApi.js';

const STEPS = [
  {
    step: '1',
    title: 'Choose a language',
    desc: 'Pick Python, Java, C++, JavaScript, or C from the dropdown.',
  },
  {
    step: '2',
    title: 'Add your code',
    desc: 'Type, paste, upload a source file, or click Sample Code.',
  },
  {
    step: '3',
    title: 'Add error context',
    desc: 'Optionally paste a compiler error or short instruction.',
  },
  {
    step: '4',
    title: 'Fix and review',
    desc: 'Inspect Diff, Fixed Code, and What I Changed, then copy or download.',
  },
];

export default function Editor({ theme, addEntry, initialSession }) {
  const [language, setLanguage] = useState(
    () => initialSession?.language || 'python'
  );
  const [code, setCode] = useState(
    () => initialSession?.originalCode ?? SAMPLE_CODE_BY_LANGUAGE.python
  );
  const [errorContext, setErrorContext] = useState(
    () => initialSession?.errorContext || ''
  );
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(() => initialSession || null);
  const [copied, setCopied] = useState(false);
  const requestIdRef = useRef(0);

  const handleLanguageChange = (newLang, loadSample = true) => {
    requestIdRef.current += 1;
    setLanguage(newLang);
    if (loadSample) {
      setCode(SAMPLE_CODE_BY_LANGUAGE[newLang] || '');
    }
    setErrorMsg('');
    setResult(null);
  };

  const handleLoadSample = () => {
    requestIdRef.current += 1;
    setCode(SAMPLE_CODE_BY_LANGUAGE[language] || '');
    setErrorMsg('');
    setResult(null);
  };

  const handleClear = () => {
    requestIdRef.current += 1;
    setCode('');
    setErrorContext('');
    setErrorMsg('');
    setResult(null);
  };

  const handleFixCode = async () => {
    if (!code.trim()) {
      setErrorMsg('Please enter, upload, or load sample code before clicking Fix Code.');
      return;
    }

    const currentRequestId = ++requestIdRef.current;
    setErrorMsg('');
    setIsLoading(true);
    try {
      const response = await fixCode(code, language, errorContext);
      if (currentRequestId !== requestIdRef.current) return;
      setResult(response);
      addEntry?.(response);
    } catch (err) {
      if (currentRequestId !== requestIdRef.current) return;
      setErrorMsg(err.message || 'Failed to analyze code.');
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  };

  const handleCopyFixed = async () => {
    if (!result?.fixedCode) return;
    try {
      await navigator.clipboard.writeText(result.fixedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMsg('Clipboard access was blocked by the browser.');
    }
  };

  const handleDownloadFixed = () => {
    if (!result?.fixedCode) return;
    const langInfo =
      LANGUAGE_OPTIONS.find((l) => l.id === result.language) || LANGUAGE_OPTIONS[0];
    const blob = new Blob([result.fixedCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fixed_${langInfo.fileName}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-white dark:bg-[#0f1115] text-zinc-900 dark:text-zinc-100 py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Compact Centered Header */}
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            AI Code Fixer
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Paste broken code, get the working, corrected version with explanations.
          </p>
        </div>

        {/* Main 2-Column Side-by-Side Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {/* LEFT PANEL: Broken Code Input */}
          <CodeEditor
            language={language}
            onLanguageChange={handleLanguageChange}
            code={code}
            onCodeChange={setCode}
            errorContext={errorContext}
            onErrorContextChange={setErrorContext}
            onLoadSample={handleLoadSample}
            isLoading={isLoading}
            theme={theme}
          />

          {/* RIGHT PANEL: Fixed Code Output */}
          <ResultPanel
            result={result}
            isLoading={isLoading}
            theme={theme}
            onCopyFixed={handleCopyFixed}
            onDownloadFixed={handleDownloadFixed}
            copied={copied}
          />
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div className="max-w-xl mx-auto flex items-center gap-2.5 p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Centered Action Bar Directly Below Both Panels */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading || (!code && !errorContext && !result)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-medium border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#18181b] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            onClick={handleFixCode}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-60 shadow-sm transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Fix Code</span>
              </>
            )}
          </button>
        </div>

        {/* How to Use This Tool */}
        <section className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="text-center text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-5">
            How to use this tool?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181b]"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-600/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold flex items-center justify-center mb-2.5">
                  {item.step}
                </div>
                <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
