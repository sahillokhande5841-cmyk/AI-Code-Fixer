import { useState, useEffect } from 'react';
import { DiffEditor } from '@monaco-editor/react';
import { LANGUAGE_OPTIONS } from '../services/mockApi.js';

export default function ResultPanel({ result, theme }) {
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

  return (
    <div className="h-full w-full flex flex-col bg-white dark:bg-[#1e1e1e]">
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#e0e0e0] dark:border-[#2b2b2b] bg-[#f3f3f3] dark:bg-[#252526] text-[11px] font-mono shrink-0">
        <div className="px-3 py-1 text-rose-600 dark:text-rose-400 md:border-r border-[#e0e0e0] dark:border-[#2b2b2b]">
          Original ({langInfo.fileName})
        </div>
        <div className="px-3 py-1 text-emerald-600 dark:text-emerald-400 border-t md:border-t-0 border-[#e0e0e0] dark:border-[#2b2b2b]">
          Fixed ({langInfo.fileName})
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <DiffEditor
          height="100%"
          language={langInfo.monacoLang}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          original={result.originalCode}
          modified={result.fixedCode}
          options={{
            readOnly: true,
            renderSideBySide: isDesktop,
            fontSize: 13.5,
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}
