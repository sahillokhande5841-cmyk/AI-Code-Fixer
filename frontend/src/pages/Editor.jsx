import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Files,
  History as HistoryIcon,
  FileCode2,
  Trash2,
  Sparkles,
  Loader2,
  Copy,
  Check,
  Download,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  AlertTriangle,
  Menu,
  GitCompare,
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

  // Workbench layout states
  const [activeSidebarView, setActiveSidebarView] = useState('history'); // 'history' | 'explorer'
  const [isSidebarDesktopOpen, setIsSidebarDesktopOpen] = useState(true);
  const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
  const [activeEditorTab, setActiveEditorTab] = useState('editor'); // 'editor' | 'diff'
  const [isProblemsOpen, setIsProblemsOpen] = useState(true);

  const editorInstanceRef = useRef(null);
  const { history, addEntry, deleteEntry, clearHistory } = useHistory();

  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.id === language) || LANGUAGE_OPTIONS[0];

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(SAMPLE_CODE_BY_LANGUAGE[newLang] || '');
    setErrorMsg('');
    setResult(null);
    setActiveEditorTab('editor');
  };

  const handleLoadSample = () => {
    setCode(SAMPLE_CODE_BY_LANGUAGE[language] || '');
    setErrorMsg('');
    setActiveEditorTab('editor');
  };

  const handleClear = () => {
    setCode('');
    setErrorMsg('');
    setResult(null);
    setActiveEditorTab('editor');
  };

  const handleFixCode = async () => {
    if (!code.trim()) {
      setErrorMsg('Editor is empty. Paste code or load a sample before running Fix Code.');
      setIsProblemsOpen(true);
      return;
    }

    setErrorMsg('');
    setIsLoading(true);
    setIsProblemsOpen(true);

    try {
      const response = await fixCode(code, language);
      setResult(response);
      addEntry(response);
      setActiveEditorTab('diff');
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
    setActiveEditorTab('diff');
    setIsProblemsOpen(true);
    setIsSidebarMobileOpen(false);
  };

  const handleDeleteHistory = (id) => {
    deleteEntry(id);
    if (result?.id === id) {
      setResult(null);
      setActiveEditorTab('editor');
    }
  };

  const handleClearHistory = () => {
    clearHistory();
    setResult(null);
    setActiveEditorTab('editor');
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

  const handleActivityClick = (view) => {
    if (activeSidebarView === view) {
      setIsSidebarDesktopOpen((prev) => !prev);
    } else {
      setActiveSidebarView(view);
      setIsSidebarDesktopOpen(true);
    }
  };

  const handleJumpToLine = (lineNumber) => {
    setActiveEditorTab('editor');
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
  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const lineCount = code ? code.split('\n').length : 0;

  const sidebarContent =
    activeSidebarView === 'history' ? (
      <HistoryPanel
        history={history}
        activeId={result?.id}
        onSelect={handleSelectHistory}
        onDelete={handleDeleteHistory}
        onClearAll={handleClearHistory}
      />
    ) : (
      <div className="flex flex-col h-full text-xs">
        <div className="h-9 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] flex items-center justify-between shrink-0">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#555555] dark:text-[#bbbbbb]">
            Samples Explorer
          </span>
        </div>
        <div className="py-1">
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSelected = opt.id === language;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  handleLanguageChange(opt.id);
                  setIsSidebarMobileOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 flex items-center gap-2 border-l-2 transition-colors ${
                  isSelected
                    ? 'border-l-[#007acc] bg-[#e4e6f1] dark:bg-[#37373d] text-[#1e1e1e] dark:text-white font-medium'
                    : 'border-l-transparent text-[#333333] dark:text-[#cccccc] hover:bg-[#e8e8e8] dark:hover:bg-[#2a2d2e]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-[#007acc] shrink-0" />
                <span className="font-mono text-[12px] truncate">{opt.fileName}</span>
                <span className="ml-auto text-[10px] text-[#666666] dark:text-[#8c8c8c]">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-[#cccccc] select-none">
      {/* 1. Top Title Bar (38px) */}
      <header className="h-[38px] shrink-0 px-2.5 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#e8e8e8] dark:bg-[#181818] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setIsSidebarMobileOpen(true)}
            aria-label="Open sidebar"
            className="lg:hidden p-1 rounded-sm text-[#555555] dark:text-[#cccccc] hover:bg-[#d4d4d4] dark:hover:bg-[#2d2d2d]"
          >
            <Menu className="w-4 h-4" />
          </button>

          <Link to="/" className="flex items-center gap-1.5 shrink-0">
            <div className="w-5 h-5 rounded-sm bg-[#007acc] flex items-center justify-center text-white">
              <Code2 className="w-3 h-3" />
            </div>
            <span className="text-xs font-semibold tracking-tight text-[#1e1e1e] dark:text-[#cccccc]">
              AI Code Fixer
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-1 ml-2 pl-2 border-l border-[#d4d4d4] dark:border-[#3c3c3c] text-[11px]">
            <Link
              to="/"
              className="px-2 py-0.5 rounded-sm text-[#555555] dark:text-[#9d9d9d] hover:text-[#1e1e1e] dark:hover:text-white hover:bg-[#dadada] dark:hover:bg-[#2d2d2d] transition-colors"
            >
              Home
            </Link>
            <span className="px-2 py-0.5 rounded-sm bg-white dark:bg-[#2d2d2d] text-[#1e1e1e] dark:text-white border border-[#d4d4d4] dark:border-[#3c3c3c] font-medium">
              Editor
            </span>
          </div>
        </div>

        {/* Right Title Bar Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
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
            title="Load Sample Code"
            className="h-7 px-2.5 rounded-sm text-xs font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] text-[#333333] dark:text-[#cccccc] hover:bg-[#f0f0f0] dark:hover:bg-[#2d2d2d] disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
          >
            <FileCode2 className="w-3.5 h-3.5 text-[#007acc]" />
            <span className="hidden md:inline">Sample Code</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading || !code}
            title="Clear Editor"
            className="h-7 px-2.5 rounded-sm text-xs font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] text-[#333333] dark:text-[#cccccc] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-[#f0f0f0] dark:hover:bg-[#2d2d2d] disabled:opacity-40 inline-flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Clear</span>
          </button>

          <button
            type="button"
            onClick={handleFixCode}
            disabled={isLoading}
            className="h-7 px-3 rounded-sm text-xs font-medium bg-[#10b981] hover:bg-[#059669] text-white disabled:opacity-60 inline-flex items-center gap-1.5 transition-colors"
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

      {/* 2. Middle Workbench Area */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Activity Bar (48px) */}
        <nav
          aria-label="Activity Bar"
          className="hidden lg:flex flex-col items-center w-12 shrink-0 border-r border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#e8e8e8] dark:bg-[#181818] py-1"
        >
          <button
            type="button"
            onClick={() => handleActivityClick('history')}
            title="Session History"
            aria-label="Session History"
            className={`w-12 h-11 flex items-center justify-center border-l-2 transition-colors ${
              activeSidebarView === 'history' && isSidebarDesktopOpen
                ? 'border-l-[#007acc] text-[#1e1e1e] dark:text-white'
                : 'border-l-transparent text-[#777777] dark:text-[#858585] hover:text-[#1e1e1e] dark:hover:text-white'
            }`}
          >
            <HistoryIcon className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => handleActivityClick('explorer')}
            title="Samples Explorer"
            aria-label="Samples Explorer"
            className={`w-12 h-11 flex items-center justify-center border-l-2 transition-colors ${
              activeSidebarView === 'explorer' && isSidebarDesktopOpen
                ? 'border-l-[#007acc] text-[#1e1e1e] dark:text-white'
                : 'border-l-transparent text-[#777777] dark:text-[#858585] hover:text-[#1e1e1e] dark:hover:text-white'
            }`}
          >
            <Files className="w-5 h-5" />
          </button>
        </nav>

        {/* Collapsible Left Sidebar */}
        <Sidebar
          isOpenDesktop={isSidebarDesktopOpen}
          isOpenMobile={isSidebarMobileOpen}
          onCloseMobile={() => setIsSidebarMobileOpen(false)}
        >
          {/* Mobile View Switcher inside drawer */}
          <div className="lg:hidden grid grid-cols-2 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#e8e8e8] dark:bg-[#181818] text-[11px] font-medium">
            <button
              type="button"
              onClick={() => setActiveSidebarView('history')}
              className={`py-2 text-center ${
                activeSidebarView === 'history'
                  ? 'bg-[#f3f3f3] dark:bg-[#252526] text-[#1e1e1e] dark:text-white border-t-2 border-t-[#007acc]'
                  : 'text-[#666666] dark:text-[#8c8c8c]'
              }`}
            >
              History
            </button>
            <button
              type="button"
              onClick={() => setActiveSidebarView('explorer')}
              className={`py-2 text-center ${
                activeSidebarView === 'explorer'
                  ? 'bg-[#f3f3f3] dark:bg-[#252526] text-[#1e1e1e] dark:text-white border-t-2 border-t-[#007acc]'
                  : 'text-[#666666] dark:text-[#8c8c8c]'
              }`}
            >
              Samples
            </button>
          </div>
          {sidebarContent}
        </Sidebar>

        {/* Main Center Workspace */}
        <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-white dark:bg-[#1e1e1e]">
          {/* Editor Tab Bar (36px) */}
          <div className="h-9 shrink-0 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#ececec] dark:bg-[#2d2d2d] flex items-center justify-between pr-2 overflow-x-auto">
            <div className="flex items-center h-full">
              <button
                type="button"
                onClick={() => setActiveEditorTab('editor')}
                className={`h-full px-3.5 text-xs font-mono flex items-center gap-2 border-r border-[#e0e0e0] dark:border-[#252526] transition-colors ${
                  activeEditorTab === 'editor'
                    ? 'bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-white border-t-2 border-t-[#007acc]'
                    : 'bg-[#ececec] dark:bg-[#2d2d2d] text-[#666666] dark:text-[#969696] hover:text-[#1e1e1e] dark:hover:text-[#cccccc]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-[#007acc]" />
                <span>{currentLang.fileName}</span>
              </button>

              <button
                type="button"
                disabled={!result}
                onClick={() => result && setActiveEditorTab('diff')}
                className={`h-full px-3.5 text-xs font-mono flex items-center gap-2 border-r border-[#e0e0e0] dark:border-[#252526] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                  activeEditorTab === 'diff' && result
                    ? 'bg-white dark:bg-[#1e1e1e] text-[#1e1e1e] dark:text-white border-t-2 border-t-[#007acc]'
                    : 'bg-[#ececec] dark:bg-[#2d2d2d] text-[#666666] dark:text-[#969696] hover:text-[#1e1e1e] dark:hover:text-[#cccccc]'
                }`}
              >
                <GitCompare className="w-3.5 h-3.5 text-[#10b981]" />
                <span>Diff View</span>
              </button>
            </div>

            {/* Right Tab Actions (Copy & Download) */}
            {result && (
              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                <button
                  type="button"
                  onClick={handleCopyFixed}
                  className="h-6 px-2 rounded-sm text-[11px] font-medium border border-[#d4d4d4] dark:border-[#3c3c3c] bg-white dark:bg-[#252526] text-[#333333] dark:text-[#cccccc] hover:bg-[#f0f0f0] dark:hover:bg-[#37373d] inline-flex items-center gap-1 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#10b981]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span className="hidden sm:inline">Copy Fixed</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadFixed}
                  className="h-6 px-2 rounded-sm text-[11px] font-medium bg-[#007acc] hover:bg-[#0062a3] text-white inline-flex items-center gap-1 transition-colors"
                >
                  <Download className="w-3 h-3" />
                  <span className="hidden sm:inline">Download</span>
                </button>
              </div>
            )}
          </div>

          {/* Center Editor / Diff Surface */}
          <div className="flex-1 min-h-0 select-text">
            {activeEditorTab === 'diff' && result ? (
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

          {/* Bottom PROBLEMS Panel */}
          <section
            className={`shrink-0 border-t border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#f3f3f3] dark:bg-[#252526] flex flex-col transition-all ${
              isProblemsOpen ? 'h-[195px]' : 'h-[32px]'
            }`}
          >
            {/* Problems Header Bar */}
            <div className="h-8 px-3 border-b border-[#e0e0e0] dark:border-[#2b2b2b] flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => setIsProblemsOpen((prev) => !prev)}
                className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#333333] dark:text-[#cccccc]"
              >
                <span className="border-b border-[#007acc] pb-0.5">Problems</span>
                <span className="px-1.5 py-0.2 rounded-full bg-[#dadada] dark:bg-[#3c3c3c] text-[10px] font-mono text-[#333333] dark:text-[#cccccc]">
                  {issues.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsProblemsOpen((prev) => !prev)}
                aria-label={isProblemsOpen ? 'Collapse problems panel' : 'Expand problems panel'}
                className="p-1 rounded-sm text-[#555555] dark:text-[#9d9d9d] hover:text-[#1e1e1e] dark:hover:text-white hover:bg-[#e0e0e0] dark:hover:bg-[#37373d]"
              >
                {isProblemsOpen ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* Problems Body */}
            {isProblemsOpen && (
              <div className="flex-1 overflow-y-auto select-text">
                {errorMsg && (
                  <div className="m-2.5 px-3 py-2 rounded-sm border border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {isLoading && (
                  <div className="h-full flex items-center justify-center gap-2 text-xs text-[#555555] dark:text-[#9d9d9d]">
                    <Loader2 className="w-4 h-4 text-[#007acc] animate-spin" />
                    <span>Analyzing {currentLang.fileName} with mock diagnostics...</span>
                  </div>
                )}

                {!isLoading && !errorMsg && !result && (
                  <div className="h-full flex items-center justify-center px-4 text-center text-xs text-[#666666] dark:text-[#8c8c8c]">
                    No problems detected yet. Click <span className="mx-1 font-semibold text-[#10b981]">Fix Code</span> to analyze.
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
            )}
          </section>
        </main>
      </div>

      {/* 3. Bottom Status Bar (24px) */}
      <footer className="h-6 shrink-0 px-3 bg-[#007acc] text-white text-[11px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsProblemsOpen((prev) => !prev)}
            className="flex items-center gap-2 hover:bg-white/15 px-1.5 py-0.5 rounded-sm transition-colors"
            title="Toggle Problems Panel"
          >
            <span className="inline-flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errorCount}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              <span>{warningCount}</span>
            </span>
          </button>

          <span className="hidden sm:inline opacity-90">Mock Analysis Mode</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[10px]">
          <span>{currentLang.label}</span>
          <span>
            {lineCount} Ln, {code.length} Chars
          </span>
          <span className="hidden sm:inline">UTF-8</span>
        </div>
      </footer>
    </div>
  );
}
