import Editor from '@monaco-editor/react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

export default function CodeEditor({
  language,
  code,
  onCodeChange,
  onLoadSample,
  onEditorMount,
  theme,
}) {
  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.id === language) || LANGUAGE_OPTIONS[0];

  return (
    <div className="relative h-full w-full bg-white dark:bg-[#1e1e1e]">
      {!code && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6">
          <div className="pointer-events-auto text-center max-w-sm rounded-sm bg-[#f3f3f3] dark:bg-[#252526] border border-[#d4d4d4] dark:border-[#3c3c3c] px-5 py-4">
            <p className="text-xs font-medium text-[#1e1e1e] dark:text-[#cccccc]">
              Editor buffer is empty ({currentLang.fileName})
            </p>
            <p className="mt-1 text-[11px] text-[#666666] dark:text-[#8c8c8c]">
              Start typing {currentLang.label} code or load a sample snippet.
            </p>
            {onLoadSample && (
              <button
                type="button"
                onClick={onLoadSample}
                className="mt-3 px-3 py-1 rounded-sm text-xs font-medium bg-[#007acc] hover:bg-[#0062a3] text-white transition-colors"
              >
                Load Sample Code
              </button>
            )}
          </div>
        </div>
      )}

      <Editor
        height="100%"
        language={currentLang.monacoLang}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        value={code}
        onChange={(val) => onCodeChange(val ?? '')}
        onMount={onEditorMount}
        options={{
          fontSize: 13.5,
          fontFamily: '"JetBrains Mono", Consolas, monospace',
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          lineNumbers: 'on',
          renderLineHighlight: 'all',
          automaticLayout: true,
          tabSize: 2,
          padding: { top: 10, bottom: 10 },
        }}
        loading={
          <div className="flex items-center justify-center h-full text-xs text-[#666666] dark:text-[#8c8c8c]">
            Loading Monaco Editor...
          </div>
        }
      />
    </div>
  );
}
