import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CodeEditor } from '../components/editor/CodeEditor';
import { useDebugging } from '../context/DebuggingContext';
import { useNotification } from '../context/NotificationContext';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { 
  Sparkles, 
  TerminalSquare, 
  ArrowRight, 
  HelpCircle, 
  CheckCircle2, 
  Loader2,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

export const CodeWorkspacePage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    selectedLanguage, 
    isAnalyzing, 
    analysisStep, 
    analyzeCode,
    activeSession 
  } = useDebugging();
  const { success } = useNotification();
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);

  const handleStartAnalysis = async () => {
    setShowAnalysisModal(true);
    const session = await analyzeCode();
    success('AST Analysis Complete', `Identified root cause for ${session.errorType}`);
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Code Workspace
            </h1>
            <Badge variant="purple" size="sm">Monaco Sandbox</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive syntax editor with AST parsing, mock execution sandbox, and 1-click AI diagnostics.
          </p>
        </div>

        {activeSession && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/app/debugger')}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            View Active Diagnosis ({activeSession.errorType})
          </Button>
        )}
      </div>

      {/* Main Monaco Editor Component */}
      <CodeEditor
        height="560px"
        onAnalyze={handleStartAnalysis}
        showTerminal={true}
      />

      {/* Analysis In-Progress / Completed Modal Dialog */}
      {showAnalysisModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-white dark:bg-navy-850 rounded-2xl border border-slate-200 dark:border-navy-700 shadow-2xl p-6 text-center">
            {isAnalyzing ? (
              <div className="py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-500 flex items-center justify-center mx-auto">
                  <Loader2 className="w-8 h-8 animate-spin" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Analyzing Code Semantics
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {analysisStep || 'Parsing Abstract Syntax Tree...'}
                  </p>
                </div>
                <div className="w-full bg-slate-100 dark:bg-navy-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full w-2/3 animate-pulse" />
                </div>
              </div>
            ) : (
              <div className="py-4 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Diagnosis & Fix Ready!
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Detected root cause for <span className="font-semibold text-rose-400">{activeSession?.errorType}</span> with {activeSession?.fixAccuracy}% confidence.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-900 border border-slate-100 dark:border-navy-750 text-xs text-left">
                  <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {activeSession?.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {activeSession?.rootCause}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-1/2"
                    onClick={() => setShowAnalysisModal(false)}
                  >
                    Stay in Editor
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-1/2"
                    onClick={() => {
                      setShowAnalysisModal(false);
                      navigate('/app/debugger');
                    }}
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Open Debugger
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tips and Guidance Card */}
      <Card className="p-4 bg-slate-50/50 dark:bg-navy-900/40 border border-slate-200/80 dark:border-navy-750">
        <div className="flex items-start gap-3">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <h4 className="font-bold text-slate-900 dark:text-slate-200">
              Interactive Workspace Guidance
            </h4>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
              Use "Load Buggy Sample" in the top bar to inspect genuine errors across TypeScript, Python, Go, Rust, Java, and C++. 
              Click "Run" to test sandbox output in the bottom console, or "Analyze Code" to invoke full AST diagnosis.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
