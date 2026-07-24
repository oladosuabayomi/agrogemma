'use client';

import { LANGUAGES } from '@/data/diseaseKnowledge';
import { useAppContext } from '@/lib/context/AppContext';
import { cn } from '@/lib/utils/cn';

export default function LanguageSwitch({ className }) {
  const { language, setLanguage } = useAppContext();

  return (
    <div className={cn('flex gap-2 rounded-full bg-forest-800/6 p-1', className)}>
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={cn(
            'flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:flex-none',
            language === lang.code
              ? 'bg-forest-800 text-mint-50 shadow-card'
              : 'text-ink-500 hover:text-forest-800'
          )}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
