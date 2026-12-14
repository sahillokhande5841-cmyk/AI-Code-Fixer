import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  FileCode2,
  Trash2,
  Sparkles,
  Loader2,
  Copy,
  Check,
  Download,
  AlertCircle,
  Menu,
  GitCompare,
  PanelLeft,
} from 'lucide-react';
import CodeEditor from '../components/CodeEditor.jsx';
import Sidebar from '../components/Sidebar.jsx';
import ResultPanel from '../components/ResultPanel.jsx';
import HistoryPanel from '../components/HistoryPanel.jsx';
import IssueCard from '../components/IssueCard.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import {
  fixCode,
  LANGUAGE_OPTIONS,
  SAMPLE_CODE_BY_LANGUAGE,
} from '../services/mockApi.js';
import { useHistory } from '../hooks/useHistory.js';

export default function Editor({ theme, onToggleTheme }) {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(SAMPLE_CODE_BY_LANGUAGE.python);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const [isSidebarDesktopOpen, setIsSidebarDesktopOpen] = useState(true);
  const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'diff'

  const editorInstanceRef = useRef(null);
  const { history, addEntry, deleteEntry, clearHistory } = useHistory();

  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.id === language) || LANGUAGE_OPTIONS[0];

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(SAMPLE_CODE_BY_LANGUAGE[newLang] || '');
    setErrorMsg('');
    setResult(null);
    setActiveTab('editor');
  };

  const handleLoadSample = () => {
    setCode(SAMPLE_CODE_BY_LANGUAGE[language] || '');
    setErrorMsg('');
    setActiveTab('editor');
  };

  const handleClear = () => {
    setCode('');
    setErrorMsg('');
    setResult(null);
    setActiveTab('editor');
  };

  const handleFixCode = async () => {
    if (!code.trim()) {
      setErrorMsg('Editor is empty. Paste code or click Sample to load an example.');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);

    try {
      const response = await fixCode(code, language);
      setResult(response);
      addEntry(response);
      setActiveTab('diff');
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
    setActiveTab('diff');
    setIsSidebarMobileOpen(false);
  };

  const handleDeleteHistory = (id) => {
    deleteEntry(id);
    if (result?.id === id) {
      setResult(null);
      setActiveTab('editor');
    }
  };

  const handleClearHistory = () => {
    clearHistory();
    setResult(null);
    setActiveTab('editor');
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
    link.download = langInfo.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleJumpToLine = (lineNumber) => {
    setActiveTab('editor');
    setTimeout(() => {
      const editor = editorInstanceRef.current;
      if (editor) {
        editor.revealLineInCenter(lineNumber);
        editor.setPosition({ lineNumber, column: 1 });
        editor.focus();
      }
    }, 50);
  };

  const issues = result?.issues || [];

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-[#cccccc]">
      {/* Top Bar */}
      <header className="h-11 shrink-0 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#e8e8e8] dark:bg-[#181818] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsSidebarMobileOpen(true)}
            aria-label="Open history"
            className="lg:hidden p-1.5 rounded-sm text-[#555555] dark:text-[#cccccc] hover:bg-[#d4d4d4] dark:hover:bg-[#2d2d2d]"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsSidebarDesktopOpen((prev) => !prev)}
            aria-label="Toggle history sidebar"
            title="Toggle History"
            className="hidden lg:inline-flex p-1.5 rounded-sm text-[#555555] dark:text-[#cccccc] hover:bg-[#d4d4d4] dark:hover:bg-[#2d2d2d]"
          >
            <PanelLeft className="w-4 h-4" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-sm bg-[#007acc] flex items-center justify-center text-white">
              <Code2 className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-semibold text-[#1e1e1e] dark:text-[#cccccc]">
              AI Code Fixer
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-1.5">
          <select
            aria-label="Programming Language"
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="h-7 px-2 rounded-sm text-xs bg-white dark:bg-[#252526] border border-[#d4d4d4] dark:border-[#3c3c3c] text-[#1e1e1e] dark:text-[#cccccc] focus:outline-none focus:border-[#007acc] cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleLoadSample}
            disabled={isLoading}
            className="h-7 px-2.5 rounded-sm text-xs font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] hover:bg-[#f0f0f0] dark:hover:bg-[#2d2d2d] disabled:opacity-50 inline-flex items-center gap-1.5"
          >
            <FileCode2 className="w-3.5 h-3.5 text-[#007acc]" />
            <span className="hidden sm:inline">Sample</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading || !code}
            className="h-7 px-2.5 rounded-sm text-xs font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] hover:text-rose-500 hover:bg-[#f0f0f0] dark:hover:bg-[#2d2d2d] disabled:opacity-40 inline-flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear</span>
          </button>

          <button
            type="button"
            onClick={handleFixCode}
            disabled={isLoading}
            className="h-7 px-3 rounded-sm text-xs font-medium bg-[#10b981] hover:bg-[#059669] text-white disabled:opacity-60 inline-flex items-center gap-1.5"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Fixing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fix Code</span>
              </>
            )}
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        <Sidebar
          isOpenDesktop={isSidebarDesktopOpen}
          isOpenMobile={isSidebarMobileOpen}
          onCloseMobile={() => setIsSidebarMobileOpen(false)}
        >
          <HistoryPanel
            history={history}
            activeId={result?.id}
            onSelect={handleSelectHistory}
            onDelete={handleDeleteHistory}
            onClearAll={handleClearHistory}
          />
        </Sidebar>

        <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="h-9 shrink-0 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#ececec] dark:bg-[#2d2d2d] flex items-center justify-between pr-2">
            <div className="flex items-center h-full">
              <button
                type="button"
                onClick={() => setActiveTab('editor')}
                className={`h-full px-3.5 text-xs font-mono flex items-center gap-2 border-r border-[#e0e0e0] dark:border-[#252526] ${
                  activeTab === 'editor'
                    ? 'bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-white border-t-2 border-t-[#007acc]'
                    : 'text-[#666666] dark:text-[#969696] hover:text-[#1e1e1e] dark:hover:text-[#cccccc]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-[#007acc]" />
                <span>{currentLang.fileName}</span>
              </button>

              <button
                type="button"
                disabled={!result}
                onClick={() => result && setActiveTab('diff')}
                className={`h-full px-3.5 text-xs font-mono flex items-center gap-2 border-r border-[#e0e0e0] dark:border-[#252526] disabled:opacity-40 disabled:cursor-not-allowed ${
                  activeTab === 'diff' && result
                    ? 'bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-white border-t-2 border-t-[#007acc]'
                    : 'text-[#666666] dark:text-[#969696] hover:text-[#1e1e1e] dark:hover:text-[#cccccc]'
                }`}
              >
                <GitCompare className="w-3.5 h-3.5 text-[#10b981]" />
                <span>Diff View</span>
              </button>
            </div>

            {result && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyFixed}
                  className="h-6 px-2.5 rounded-sm text-[11px] font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] hover:bg-[#f0f0f0] dark:hover:bg-[#37373d] inline-flex items-center gap-1"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#10b981]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadFixed}
                  className="h-6 px-2.5 rounded-sm text-[11px] font-medium bg-[#007acc] hover:bg-[#0062a3] text-white inline-flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </button>
              </div>
            )}
          </div>

          {/* Editor / Diff */}
          <div className="flex-1 min-h-0">
            {activeTab === 'diff' && result ? (
              <ResultPanel result={result} theme={theme} />
            ) : (
              <CodeEditor
                language={language}
                code={code}
                onCodeChange={setCode}
                onLoadSample={handleLoadSample}
                onEditorMount={(editor) => {
                  editorInstanceRef.current = editor;
                }}
                theme={theme}
              />
            )}
          </div>

          {/* Simple Problems Panel */}
          <section className="h-44 shrink-0 border-t border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#f3f3f3] dark:bg-[#252526] flex flex-col">
            <div className="h-8 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] flex items-center justify-between shrink-0 text-[11px] font-semibold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span>Problems</span>
                <span className="px-1.5 rounded-full bg-[#dadada] dark:bg-[#3c3c3c] text-[10px] font-mono">
                  {issues.length}
                </span>
              </div>
              <span className="font-mono font-normal text-[10px] text-[#666666] dark:text-[#8c8c8c] normal-case">
                {currentLang.label}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto">
              {errorMsg && (
                <div className="m-2.5 px-3 py-2 rounded-sm border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {isLoading && (
                <div className="h-full flex items-center justify-center gap-2 text-xs text-[#666666] dark:text-[#9d9d9d]">
                  <Loader2 className="w-4 h-4 text-[#007acc] animate-spin" />
                  <span>Analyzing {currentLang.fileName}...</span>
                </div>
              )}

              {!isLoading && !errorMsg && !result && (
                <div className="h-full flex items-center justify-center px-4 text-xs text-[#666666] dark:text-[#8c8c8c]">
                  No problems yet. Click <span className="mx-1 font-semibold text-[#10b981]">Fix Code</span> to analyze.
                </div>
              )}

              {!isLoading && !errorMsg && result && issues.length > 0 && (
                <div>
                  {issues.map((issue) => (
                    <IssueCard
                      key={issue.id}
                      issue={issue}
                      onSelectLine={handleJumpToLine}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
