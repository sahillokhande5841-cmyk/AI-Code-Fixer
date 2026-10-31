import React, { createContext, useContext, useState, useCallback } from 'react';
import { SupportedLanguage, DebuggingSession, Project } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/mockLanguages';
import { MOCK_SESSIONS } from '../data/mockSessions';
import { MOCK_PROJECTS } from '../data/mockProjects';

interface DebuggingContextType {
  languages: SupportedLanguage[];
  selectedLanguage: SupportedLanguage;
  setSelectedLanguage: (lang: SupportedLanguage) => void;
  currentCode: string;
  setCurrentCode: (code: string) => void;
  activeSession: DebuggingSession | null;
  setActiveSession: (session: DebuggingSession | null) => void;
  sessions: DebuggingSession[];
  projects: Project[];
  isAnalyzing: boolean;
  analysisStep: string;
  analyzeCode: () => Promise<DebuggingSession>;
  runTerminalOutput: string[];
  isRunningCode: boolean;
  runCodeSimulation: () => void;
  clearTerminal: () => void;
  applyFix: () => void;
  addProject: (newProject: { name: string; description: string; language: string; tags: string[] }) => void;
  loadSampleBuggyCode: () => void;
  loadCleanCode: () => void;
}

const DebuggingContext = createContext<DebuggingContextType | undefined>(undefined);

export const DebuggingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const languages = SUPPORTED_LANGUAGES;
  const [selectedLanguage, setSelectedLanguageState] = useState<SupportedLanguage>(SUPPORTED_LANGUAGES[1]); // TypeScript default
  const [currentCode, setCurrentCode] = useState<string>(SUPPORTED_LANGUAGES[1].sampleErrorCode);
  const [sessions, setSessions] = useState<DebuggingSession[]>(MOCK_SESSIONS);
  const [activeSession, setActiveSession] = useState<DebuggingSession | null>(MOCK_SESSIONS[0]);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [isRunningCode, setIsRunningCode] = useState<boolean>(false);
  const [runTerminalOutput, setRunTerminalOutput] = useState<string[]>([
    'AI Code Fixer Runtime Environment v1.0.0 (Sandbox Mode)',
    'Type or paste code into the Monaco Editor, then click "Analyze Code" or "Run Code".',
    'Ready.'
  ]);

  const setSelectedLanguage = useCallback((lang: SupportedLanguage) => {
    setSelectedLanguageState(lang);
    setCurrentCode(lang.sampleErrorCode);
    // Find matching mock session for this language if available
    const matchingSession = sessions.find(
      s => s.language.toLowerCase() === lang.name.toLowerCase()
    );
    if (matchingSession) {
      setActiveSession(matchingSession);
    }
  }, [sessions]);

  const loadSampleBuggyCode = useCallback(() => {
    setCurrentCode(selectedLanguage.sampleErrorCode);
  }, [selectedLanguage]);

  const loadCleanCode = useCallback(() => {
    setCurrentCode(selectedLanguage.defaultCode);
  }, [selectedLanguage]);

  const analyzeCode = useCallback(async (): Promise<DebuggingSession> => {
    setIsAnalyzing(true);
    setAnalysisStep('Initializing AST syntax parser...');

    await new Promise(resolve => setTimeout(resolve, 350));
    setAnalysisStep(`Parsing ${selectedLanguage.name} syntax tree & symbol table...`);

    await new Promise(resolve => setTimeout(resolve, 450));
    setAnalysisStep('Detecting type violations, null dereferences, and potential logic regressions...');

    await new Promise(resolve => setTimeout(resolve, 400));
    setAnalysisStep('Generating AI verified fix & diff explanation...');

    await new Promise(resolve => setTimeout(resolve, 300));

    // Determine target session or create derived diagnosis from current language
    const existing = sessions.find(
      s => s.language.toLowerCase() === selectedLanguage.name.toLowerCase()
    ) || sessions[0];

    const updatedSession: DebuggingSession = {
      ...existing,
      id: `dbg-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'fixed',
      originalCode: currentCode || existing.originalCode,
    };

    setActiveSession(updatedSession);
    setSessions(prev => [updatedSession, ...prev]);
    setIsAnalyzing(false);
    setAnalysisStep('');

    return updatedSession;
  }, [currentCode, selectedLanguage, sessions]);

  const runCodeSimulation = useCallback(() => {
    setIsRunningCode(true);
    setRunTerminalOutput(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Compiling & Executing ${selectedLanguage.name} sandbox...`
    ]);

    setTimeout(() => {
      // Simulate realistic runtime stack trace based on whether code looks buggy
      if (currentCode.includes('toUpperCase()') && !currentCode.includes('?.toUpperCase()')) {
        setRunTerminalOutput(prev => [
          ...prev,
          'TypeError: Cannot read properties of undefined (reading \'toUpperCase\')',
          '    at calculateOrderTotal (src/services/pricing.ts:23:23)',
          '    at Object.<anonymous> (test_runner.ts:41:9)',
          'Process exited with status code 1 (FAILED)',
          '💡 Tip: Click "Analyze Code" above for an automated AI diagnosis & fix.'
        ]);
      } else if (currentCode.includes('/ times_per_year') && !currentCode.includes('times_per_year <= 0')) {
        setRunTerminalOutput(prev => [
          ...prev,
          'ZeroDivisionError: float division by zero',
          '    at calculate_compound_interest (algorithms/rates.py:12)',
          'Process exited with status code 1 (FAILED)',
          '💡 Tip: Click "Analyze Code" above for an automated AI diagnosis & fix.'
        ]);
      } else {
        setRunTerminalOutput(prev => [
          ...prev,
          'Running test assertions...',
          '✓ Test Suite 1: Input Validation passed (14ms)',
          '✓ Test Suite 2: Boundary Value Analysis passed (22ms)',
          '✓ Test Suite 3: Memory & Concurrency Check passed (18ms)',
          'All 3 assertions passed. Exit status: 0 (SUCCESS).'
        ]);
      }
      setIsRunningCode(false);
    }, 800);
  }, [currentCode, selectedLanguage]);

  const clearTerminal = useCallback(() => {
    setRunTerminalOutput(['Terminal cleared.']);
  }, []);

  const applyFix = useCallback(() => {
    if (activeSession) {
      setCurrentCode(activeSession.correctedCode);
      setActiveSession(prev => prev ? { ...prev, status: 'fixed' } : null);
    }
  }, [activeSession]);

  const addProject = useCallback((newProject: { name: string; description: string; language: string; tags: string[] }) => {
    const project: Project = {
      id: `proj-${Date.now()}`,
      name: newProject.name,
      description: newProject.description,
      language: newProject.language,
      lastModified: 'Just now',
      errorCount: 0,
      fixedCount: 0,
      status: 'active',
      fileCount: 1,
      tags: newProject.tags.length > 0 ? newProject.tags : ['New'],
      totalSessions: 0
    };
    setProjects(prev => [project, ...prev]);
  }, []);

  return (
    <DebuggingContext.Provider
      value={{
        languages,
        selectedLanguage,
        setSelectedLanguage,
        currentCode,
        setCurrentCode,
        activeSession,
        setActiveSession,
        sessions,
        projects,
        isAnalyzing,
        analysisStep,
        analyzeCode,
        runTerminalOutput,
        isRunningCode,
        runCodeSimulation,
        clearTerminal,
        applyFix,
        addProject,
        loadSampleBuggyCode,
        loadCleanCode,
      }}
    >
      {children}
    </DebuggingContext.Provider>
  );
};

export const useDebugging = (): DebuggingContextType => {
  const context = useContext(DebuggingContext);
  if (!context) {
    throw new Error('useDebugging must be used within a DebuggingProvider');
  }
  return context;
};
