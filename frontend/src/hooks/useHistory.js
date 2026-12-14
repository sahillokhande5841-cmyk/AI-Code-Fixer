import { useState, useEffect, useCallback } from 'react';

const HISTORY_STORAGE_KEY = 'ai-code-fixer-history';
const MAX_HISTORY_ITEMS = 30;

export function useHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const addEntry = useCallback((session) => {
    setHistory((prev) => [session, ...prev].slice(0, MAX_HISTORY_ITEMS));
  }, []);

  const deleteEntry = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return { history, addEntry, deleteEntry, clearHistory };
}
