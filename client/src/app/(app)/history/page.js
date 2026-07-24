'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Camera, FileText, Trees, Sprout, Wheat } from 'lucide-react';
import SeverityBadge from '@/components/app/SeverityBadge';
import { useAppContext } from '@/lib/context/AppContext';
import { useT } from '@/lib/i18n/useT';

const CROP_ICONS = { Cassava: Trees, Tomato: Sprout, Maize: Wheat };

function groupByMonth(items) {
  return items.reduce((acc, item) => {
    const key = new Date(item.date).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    acc[key] = acc[key] || [];
    acc[key].push(item);
    return acc;
  }, {});
}

export default function HistoryPage() {
  const { history } = useAppContext();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const t = useT();

  const filtered = useMemo(() => {
    if (!query.trim()) return history;
    const q = query.toLowerCase();
    return history.filter(
      (item) =>
        item.crop.toLowerCase().includes(q) || item.diseaseName.toLowerCase().includes(q)
    );
  }, [history, query]);

  const grouped = groupByMonth(filtered);

  function viewReport(item) {
    const entry = {
      id: item.id,
      crop: item.crop,
      diseaseName: item.diseaseName,
      severity: item.severity,
      confidence: item.confidence,
      date: item.date,
      scanId: item.scanId || `CG-${item.id.slice(-5)}`,
      signs: item.signs || [
        { icon: 'leaf', label: 'Visual pattern match' },
        { icon: 'check', label: 'Consistent with prior scans' },
      ],
      actions: item.actions || ['Continue monitoring', 'Re-scan in 5–7 days'],
      summary: item.summary || 'Saved diagnosis from your scan history.',
      imageUrl: item.imageUrl || null,
    };
    sessionStorage.setItem('agrogemma_last_result', JSON.stringify(entry));
    router.push('/results');
  }

  return (
    <div className="relative py-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-display text-2xl font-bold text-forest-950 lg:text-3xl">
          {t.history.title}
        </h1>
        <p className="mt-1 text-sm text-ink-500">{t.history.subtitle}</p>

        <div className="relative mt-5 max-w-md">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.history.searchPlaceholder}
            className="w-full rounded-2xl bg-white py-3 pl-11 pr-4 text-sm text-ink-700 shadow-card outline-none placeholder:text-ink-300 focus:ring-2 focus:ring-forest-500/40"
          />
        </div>
      </motion.div>

      {Object.keys(grouped).length === 0 && (
        <p className="mt-10 text-center text-sm text-ink-300">{t.history.noResults} &ldquo;{query}&rdquo;.</p>
      )}

      {Object.entries(grouped).map(([month, items]) => (
        <div key={month} className="mt-8">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-ink-300">
            {month}
          </p>
          <div className="relative flex flex-col gap-4 sm:pl-12">
            <div className="absolute bottom-0 left-4 top-2 hidden w-px bg-forest-900/10 sm:block" />
            {items.map((item, i) => {
              const Icon = CROP_ICONS[item.crop] || Sprout;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="relative"
                >
                  <span className="absolute -left-12 top-4 hidden h-8 w-8 items-center justify-center rounded-full bg-mint-50 text-forest-700 ring-4 ring-mint-50 sm:flex">
                    <Icon size={16} />
                  </span>
                  <div className="flex gap-4 rounded-2xl bg-white p-4 shadow-card">
                    <div
                      className="h-16 w-16 shrink-0 rounded-xl"
                      style={{ backgroundColor: item.thumbnailColor || '#3E7A4A' }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-base font-bold text-forest-950">
                          {item.crop} - {item.diseaseName}
                        </p>
                        <SeverityBadge severity={item.severity} className="shrink-0" />
                      </div>
                      <p className="mt-1 text-xs text-ink-500">
                        {new Date(item.date).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}{' '}
                        ·{' '}
                        {new Date(item.date).toLocaleTimeString(undefined, {
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </p>
                      <button
                        onClick={() => viewReport(item)}
                        className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-forest-700 underline decoration-forest-700/30 underline-offset-2"
                      >
                        <FileText size={14} /> {t.common.viewReport}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}

      <button
        onClick={() => router.push('/scan')}
        className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-mint-50 shadow-card-lg transition-transform active:scale-90 lg:bottom-10 lg:right-10"
        aria-label="Scan new leaf"
      >
        <Camera size={22} />
      </button>
    </div>
  );
}
