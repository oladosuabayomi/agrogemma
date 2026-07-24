'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { historyApi } from '@/lib/api/endpoints';
import { SEED_HISTORY } from '@/data/mockHistory';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [isOnline, setIsOnline] = useState(true);
  const [history, setHistory] = useState(SEED_HISTORY);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [lastScan, setLastScan] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('agrogemma_language');
    if (stored) {
      setLanguage(stored);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('agrogemma_language', language);
  }, [language]);

  useEffect(() => {
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    historyApi
      .list()
      .then(({ data }) => setHistory(data))
      .catch(() => setHistory(SEED_HISTORY))
      .finally(() => setHistoryLoaded(true));
  }, []);

  const addDiagnosis = useCallback(async (entry) => {
    setHistory((prev) => [entry, ...prev]);
    setLastScan(entry);
    try {
      await historyApi.save(entry);
    } catch {
      // Offline-safe: entry already lives in local state/localStorage via
      // the mock adapter; a real backend integration would enqueue a retry
      // here instead of silently dropping it.
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      isOnline,
      history,
      historyLoaded,
      addDiagnosis,
      lastScan,
      setLastScan,
    }),
    [language, isOnline, history, historyLoaded, addDiagnosis, lastScan]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
