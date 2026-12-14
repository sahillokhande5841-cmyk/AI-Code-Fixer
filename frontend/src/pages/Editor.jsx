import { useState } from 'react';
import { AlertCircle, Loader2, Sparkles } from 'lucide-react';
import CodeEditor from '../components/CodeEditor.jsx';
import Sidebar from '../components/Sidebar.jsx';

const INITIAL_SAMPLES = {
  python: `def calculate_average(numbers):
    total = 0
    for n in numbers
        total += n
    return total / len(numbers)

print(calculate_average([]))`,
  java: `public class Main {
    public static void main(String[] args) {
        String name = null;
        System.out.println(name.length());
        int[] nums = {1, 2, 3};
        System.out.println(nums[3]);
    }
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    int* ptr = nullptr;
    cout << *ptr << endl;
    int arr[3] = {10, 20, 30};
    cout << arr[3] << endl
    return 0;
}`,
  javascript: `function getUserDiscount(user) {
  if (user.isPremium = true) {
    return user.cartTotal * 0.2;
  }
  return 0;
}

console.log(getUserDiscount(null));`,
  c: `#include <stdio.h>

int main() {
    int a = 10, b = 0;
    int result = a / b;
    printf("Result: %d\\n", result)
    return 0;
}`,
};

export default function Editor({ theme, isSidebarOpen, onCloseSidebar }) {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(INITIAL_SAMPLES.python);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(INITIAL_SAMPLES[newLang] || '');
    setErrorMsg('');
    setResult(null);
  };

  const handleLoadSample = () => {
    setCode(INITIAL_SAMPLES[language] || '');
    setErrorMsg('');
  };

  const handleClear = () => {
    setCode('');
    setErrorMsg('');
    setResult(null);
  };

  const handleFixCode = () => {
    if (!code.trim()) {
      setErrorMsg('Please enter or load some code before running Fix Code.');
      return;
    }
    setErrorMsg('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <Sidebar isOpen={isSidebarOpen} onClose={onCloseSidebar}>
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          History panel will load here.
        </div>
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
      </main>
    </div>
  );
}
