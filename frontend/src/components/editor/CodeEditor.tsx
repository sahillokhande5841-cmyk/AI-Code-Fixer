import React, { useRef } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { useTheme } from '../../context/ThemeContext';
import { useDebugging } from '../../context/DebuggingContext';
import { useNotification } from '../../context/NotificationContext';
import { Button } from '../common/Button';
import { 
  Play, 
  Sparkles, 
  Trash2, 
  Upload, 
  AlignLeft, 
  Code2, 
  FileCode2,
  Terminal,
  RefreshCw
} from 'lucide-react';

interface CodeEditorProps {
  height?: string;
  onAnalyze?: () => void;
  showTerminal?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  height = '500px',
  onAnalyze,
  showTerminal = true,
}) => {
  const { theme } = useTheme();
  const {
    languages,
    selectedLanguage,
    setSelectedLanguage,
    currentCode,
    setCurrentCode,
    isAnalyzing,
    analyzeCode,
    runCodeSimulation,
    isRunningCode,
    runTerminalOutput,
    clearTerminal,
    loadSampleBuggyCode,
  } = useDebugging();
  const { success, info } = useNotification();
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  const handleFormat = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument')?.run();
      success('Code Formatted', 'Applied standard language formatting rules.');
    }
  };

  const handleClear = () => {
    setCurrentCode('');
    info('Editor Cleared', 'Workspace code buffer has been reset.');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setCurrentCode(content);
        success('File Uploaded', `Loaded ${file.name} successfully.`);
      };
      reader.readAsText(file);
    }
  };

  const triggerAnalysis = async () => {
    if (onAnalyze) {
      onAnalyze();
    } else {
      await analyzeCode();
    }
  };

  return (
    <div className="flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 shadow-md">
      {/* Top Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 dark:bg-navy-850 border-b border-slate-200 dark:border-navy-700">
        <div className="flex items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-brand-500" />
            <select
              value={selectedLanguage.id}
              onChange={(e) => {
                const target = languages.find((l) => l.id === e.target.value);
                if (target) {
                  setSelectedLanguage(target);
                  info('Language Changed', `Switched mode to ${target.name} (${target.version})`);
                }
              }}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer shadow-sm"
            >
              {languages.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.name} ({lang.version})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={loadSampleBuggyCode}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:text-brand-500 hover:bg-slate-200/50 dark:hover:bg-navy-750 rounded-lg transition-colors border border-transparent hover:border-slate-300 dark:hover:border-navy-700"
            title="Load sample code with genuine bugs for testing"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Load Buggy Sample</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* File Upload Hidden Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            className="hidden"
            accept=".py,.ts,.js,.go,.rs,.java,.cpp,.c,.txt"
          />

          <Button
            size="sm"
            variant="ghost"
            onClick={() => fileInputRef.current?.click()}
            leftIcon={<Upload className="w-3.5 h-3.5" />}
            title="Upload code file"
          >
            <span className="hidden md:inline">Upload</span>
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={handleFormat}
            leftIcon={<AlignLeft className="w-3.5 h-3.5" />}
            title="Format document"
          >
            <span className="hidden md:inline">Format</span>
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={handleClear}
            leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-400" />}
            title="Clear editor"
          >
            <span className="hidden md:inline">Clear</span>
          </Button>

          <div className="h-4 w-px bg-slate-300 dark:bg-navy-700 mx-1" />

          {/* Run Code Button (UI Simulation) */}
          <Button
            size="sm"
            variant="secondary"
            onClick={runCodeSimulation}
            isLoading={isRunningCode}
            leftIcon={<Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />}
          >
            Run
          </Button>

          {/* Analyze Code Button */}
          <Button
            size="sm"
            variant="primary"
            onClick={triggerAnalysis}
            isLoading={isAnalyzing}
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-amber-300" />}
          >
            Analyze Code
          </Button>
        </div>
      </div>

      {/* Monaco Code Editor Surface */}
      <div className="relative w-full" style={{ height }}>
        <Editor
          height="100%"
          language={selectedLanguage.monacoLanguage}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          value={currentCode}
          onChange={(val) => setCurrentCode(val || '')}
          onMount={handleEditorDidMount}
          options={{
            fontSize: 14,
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 12, bottom: 12 },
          }}
          loading={
            <div className="flex items-center justify-center h-full text-xs text-slate-500">
              Loading Monaco Editor...
            </div>
          }
        />
      </div>

      {/* Editor Footer Status Bar */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-slate-100 dark:bg-navy-850 border-t border-slate-200 dark:border-navy-700 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <FileCode2 className="w-3.5 h-3.5 text-brand-500" />
            <span>{selectedLanguage.name} {selectedLanguage.extension}</span>
          </span>
          <span>UTF-8</span>
          <span>Spaces: 2</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{currentCode.split('\n').length} lines</span>
          <span>{currentCode.length} characters</span>
        </div>
      </div>

      {/* Interactive Runtime Terminal Console (UI only execution) */}
      {showTerminal && (
        <div className="border-t border-slate-200 dark:border-navy-700 bg-slate-900 text-slate-200 font-mono text-xs">
          <div className="flex items-center justify-between px-4 py-1.5 bg-slate-950 border-b border-slate-800">
            <div className="flex items-center gap-2 text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-[11px] tracking-wide uppercase">Output Terminal (Sandbox)</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearTerminal}
                className="text-[11px] text-slate-400 hover:text-slate-200 hover:underline"
              >
                Clear Output
              </button>
            </div>
          </div>
          <div className="p-3.5 max-h-40 overflow-y-auto space-y-1 selection:bg-slate-700">
            {runTerminalOutput.map((line, idx) => {
              const isError = line.toLowerCase().includes('error') || line.includes('FAILED');
              const isSuccess = line.includes('SUCCESS') || line.includes('passed');
              const isTip = line.includes('💡');

              return (
                <div
                  key={idx}
                  className={`leading-relaxed ${
                    isError
                      ? 'text-rose-400 font-medium'
                      : isSuccess
                      ? 'text-emerald-400 font-medium'
                      : isTip
                      ? 'text-amber-300'
                      : 'text-slate-300'
                  }`}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
