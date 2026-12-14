import { useState, useEffect, useCallback } from 'react';

const MAX_HISTORY_ITEMS = 30;

function getStorageKey(userEmail) {
  if (!userEmail) return null;
  return `ai-code-fixer-history:${userEmail.trim().toLowerCase()}`;
}

export function useHistory(userEmail) {
  const storageKey = getStorageKey(userEmail);

  const [history, setHistory] = useState(() => {
    if (!storageKey) return [];
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history, storageKey]);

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
