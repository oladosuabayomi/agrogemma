'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio } from 'lucide-react';
import { runLocalDiagnosis, getGpsPlaceholder } from '@/lib/ai/diagnosisEngine';
import { useAppContext } from '@/lib/context/AppContext';

const READOUTS = [
  { label: 'Leaf Temp', value: '29.1°C' },
  { label: 'Nutrient Status', value: 'None Detected' },
  { label: 'Photosynthesis Rate', value: 'High' },
  { label: 'Pest/Disease', value: 'Scanning…' },
];

export default function AnalyzingPage() {
  const router = useRouter();
  const { addDiagnosis } = useAppContext();
  const [progress, setProgress] = useState(0);
  const [stageLabel, setStageLabel] = useState('Loading Gemma model weights…');
  const [imageUrl, setImageUrl] = useState(null);
  const ranRef = useRef(false);

  useEffect(() => {
    const pending = sessionStorage.getItem('agrogemma_pending_image');
    const name = sessionStorage.getItem('agrogemma_pending_name') || 'scan.jpg';
    setImageUrl(pending && pending !== 'camera-capture-fallback' ? pending : null);

    if (ranRef.current) return;
    ranRef.current = true;

    runLocalDiagnosis(pending || name, {
      onStage: (stage) => {
        setStageLabel(stage.label);
        setProgress(stage.progress);
      },
    }).then((result) => {
      const gps = getGpsPlaceholder();
      const entry = {
        id: `h-${Date.now()}`,
        crop: result.crop,
        diseaseName: result.name,
        severity: result.severity,
        confidence: result.confidence,
        date: result.timestamp,
        thumbnailColor: '#3E7A4A',
        scanId: result.scanId,
        signs: result.signs,
        actions: result.actions,
        summary: result.summary,
        imageUrl: pending && pending !== 'camera-capture-fallback' ? pending : null,
        gps,
      };
      sessionStorage.setItem('agrogemma_last_result', JSON.stringify(entry));
      addDiagnosis(entry);
      setTimeout(() => router.replace('/results'), 350);
    });
  }, [router, addDiagnosis]);

  return (
    <div className="flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center py-10 lg:min-h-[70vh]">
      <div className="relative w-full max-w-sm overflow-hidden rounded-3xl shadow-card-lg">
        <div className="relative aspect-square w-full bg-forest-950">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt="Captured leaf" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-forest-800 to-forest-950 text-leaf-300/40">
              <svg viewBox="0 0 120 120" className="h-2/3 w-2/3" fill="none">
                <path
                  d="M60 10C30 10 12 35 12 65c0 25 18 45 34 52 8-38 14-72 14-107Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[10px] font-semibold text-leaf-300">
            <Radio size={11} className="animate-pulse" /> AI Scanning
          </div>

          <div className="absolute left-3 top-10 font-mono text-[9px] leading-tight text-leaf-200/80">
            <p>Scan ID: CG-10588</p>
            <p>GPS: 7.46°N, 3.94°E</p>
          </div>

          {READOUTS.map((r, i) => (
            <div
              key={r.label}
              className="absolute font-mono text-[9px] leading-tight text-leaf-200/90"
              style={{
                top: `${28 + i * 15}%`,
                [i % 2 === 0 ? 'left' : 'right']: '3%',
                textAlign: i % 2 === 0 ? 'left' : 'right',
              }}
            >
              <p className="text-leaf-400/70">{r.label}</p>
              <p className="font-semibold text-mint-50">{r.value}</p>
            </div>
          ))}

          <motion.div
            className="absolute inset-x-0 h-1/4 bg-gradient-to-b from-transparent via-leaf-400/40 to-transparent"
            animate={{ y: ['-30%', '130%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>

      <div className="mt-8 w-full max-w-sm">
        <div className="h-2 w-full overflow-hidden rounded-full bg-forest-800/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-forest-500 to-leaf-400"
            animate={{ width: `${Math.round(progress * 100)}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
        <h2 className="mt-5 text-center font-display text-lg font-bold text-forest-950">
          Analyzing crop…
        </h2>
        <AnimatePresence mode="wait">
          <motion.p
            key={stageLabel}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="mt-1 text-center text-sm text-ink-500"
          >
            {stageLabel}
          </motion.p>
        </AnimatePresence>
        <p className="mt-3 text-center text-xs text-ink-300">
          Gemma AI is processing your image locally for maximum privacy.
        </p>
      </div>
    </div>
  );
}
