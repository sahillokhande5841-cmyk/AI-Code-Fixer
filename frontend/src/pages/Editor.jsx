import { useState } from 'react';
import { AlertCircle, Loader2, Sparkles } from 'lucide-react';
import CodeEditor, { LANGUAGE_OPTIONS } from '../components/CodeEditor.jsx';
import Sidebar from '../components/Sidebar.jsx';
import ResultPanel from '../components/ResultPanel.jsx';
import HistoryPanel from '../components/HistoryPanel.jsx';
import { fixCode, SAMPLE_CODE_BY_LANGUAGE } from '../services/mockApi.js';
import { useHistory } from '../hooks/useHistory.js';

export default function Editor({ theme, isSidebarOpen, onCloseSidebar }) {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(SAMPLE_CODE_BY_LANGUAGE.python);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const { history, addEntry, deleteEntry, clearHistory } = useHistory();

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(SAMPLE_CODE_BY_LANGUAGE[newLang] || '');
    setErrorMsg('');
    setResult(null);
  };

  const handleLoadSample = () => {
    setCode(SAMPLE_CODE_BY_LANGUAGE[language] || '');
    setErrorMsg('');
  };

  const handleClear = () => {
    setCode('');
    setErrorMsg('');
    setResult(null);
  };

  const handleFixCode = async () => {
    if (!code.trim()) {
      setErrorMsg('Please enter or load some code before running Fix Code.');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);
    try {
      const response = await fixCode(code, language);
      setResult(response);
      addEntry(response);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to analyze code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (session) => {
    setLanguage(session.language);
    setCode(session.originalCode);
    setResult(session);
    setErrorMsg('');
    onCloseSidebar();
  };

  const handleDeleteHistory = (id) => {
    deleteEntry(id);
    if (result?.id === id) {
      setResult(null);
    }
  };

  const handleClearHistory = () => {
    clearHistory();
    setResult(null);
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
    link.download = `fixed_code.${langInfo.ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <Sidebar isOpen={isSidebarOpen} onClose={onCloseSidebar}>
        <HistoryPanel
          history={history}
          activeId={result?.id}
          onSelect={handleSelectHistory}
          onDelete={handleDeleteHistory}
          onClearAll={handleClearHistory}
        />
      </Sidebar>

      <main className="flex-1 min-w-0 p-4 sm:p-6 max-w-6xl mx-auto w-full space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Code Fixer Workspace
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            Choose a programming language, edit or paste your code, and click Fix Code to inspect detected issues.
          </p>
        </div>

        <CodeEditor
          language={language}
          onLanguageChange={handleLanguageChange}
          code={code}
          onCodeChange={setCode}
          onLoadSample={handleLoadSample}
          onClear={handleClear}
          onFixCode={handleFixCode}
          isLoading={isLoading}
          theme={theme}
        />

        {errorMsg && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {isLoading && (
          <div className="p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col items-center justify-center text-center">
            <Loader2 className="w-6 h-6 text-emerald-500 animate-spin mb-2.5" />
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Scanning syntax &amp; logic patterns...
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Preparing mock diagnostics and corrected code output.
            </p>
          </div>
        )}

        {!isLoading && !result && !errorMsg && (
          <div className="p-8 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 text-center">
            <Sparkles className="w-5 h-5 text-violet-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Ready to analyze your code
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Click <span className="font-semibold text-emerald-600 dark:text-emerald-400">Fix Code</span> above to view detected issues and side-by-side differences.
            </p>
          </div>
        )}

        {!isLoading && result && (
          <ResultPanel
            result={result}
            theme={theme}
            onCopyFixed={handleCopyFixed}
            onDownloadFixed={handleDownloadFixed}
            copied={copied}
          />
        )}
      </main>
    </div>
  );
}
