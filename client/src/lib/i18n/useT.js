'use client';

import { useMemo } from 'react';
import { useAppContext } from '@/lib/context/AppContext';
import { getTranslations } from '@/lib/i18n/translations';

/**
 * useT – Translation hook.
 *
 * Returns the full translations object for the currently selected language.
 * Access strings via `t.dashboard.greeting`, `t.nav.scan`, etc.
 *
 * @returns {{ common, nav, dashboard, scan, history, results }}
 */
export function useT() {
  const { language } = useAppContext();
  return useMemo(() => getTranslations(language), [language]);
}
