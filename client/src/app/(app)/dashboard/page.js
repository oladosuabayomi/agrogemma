'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Image as ImageIcon, Lightbulb, Sun, Droplet, WifiOff, Cpu } from 'lucide-react';
import LanguageSwitch from '@/components/app/LanguageSwitch';
import { useAppContext } from '@/lib/context/AppContext';
import { useT } from '@/lib/i18n/useT';

export default function DashboardPage() {
  const { isOnline, history } = useAppContext();
  const router = useRouter();
  const fileInputRef = useRef(null);
  const t = useT();

  function handleGalleryPick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    sessionStorage.setItem('agrogemma_pending_image', url);
    sessionStorage.setItem('agrogemma_pending_name', file.name);
    router.push('/analyzing');
  }

  const recent = history.slice(0, 2);

  return (
    <div className="py-6 lg:py-0">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:flex lg:items-end lg:justify-between"
      >
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 lg:text-3xl">
            {t.dashboard.greeting} <span className="inline-block animate-[float_2.4s_ease-in-out_infinite]">👋</span>
          </h1>
          <p className="mt-1 text-sm text-ink-500 lg:text-base">
            {t.dashboard.subtitle}
          </p>
        </div>
        <LanguageSwitch className="mt-5 lg:mt-0" />
      </motion.div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:mt-10 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="lg:col-span-2"
        >
          <Link
            href="/scan"
            className="group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-forest-700 to-forest-900 p-6 text-mint-50 shadow-card-lg transition-transform hover:-translate-y-0.5 lg:p-8"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 transition-transform duration-500 group-hover:scale-125" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
              <Camera size={20} />
            </div>
            <p className="relative mt-8 font-display text-xl font-bold lg:text-2xl">
              {t.dashboard.scanCard}
            </p>
            <p className="relative mt-1 text-sm text-mint-100/70">
              {t.dashboard.scanCardSub}
            </p>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex h-full w-full flex-col justify-between rounded-3xl bg-white p-6 text-left shadow-card transition-transform hover:-translate-y-0.5 lg:p-8"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-800/8 text-forest-700">
              <ImageIcon size={20} />
            </div>
            <div className="mt-8">
              <p className="font-display text-lg font-bold text-forest-950">
                {t.dashboard.galleryCard}
              </p>
              <p className="mt-1 text-sm text-ink-500">{t.dashboard.galleryCardSub}</p>
            </div>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleGalleryPick}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-4 flex items-start gap-3 rounded-2xl bg-clay-100/60 p-4"
      >
        <Lightbulb size={18} className="mt-0.5 shrink-0 text-clay-500" />
        <div>
          <p className="text-sm font-bold text-forest-900">{t.dashboard.proTip}</p>
          <p className="text-sm text-ink-500">
            {t.dashboard.proTipDesc}
          </p>
        </div>
      </motion.div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl bg-white p-4 shadow-card"
        >
          <Sun size={18} className="text-clay-500" />
          <p className="mt-2 text-sm font-bold text-forest-950">32°C Lagos</p>
          <p className="text-xs text-ink-500">{t.dashboard.weatherLabel}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="rounded-2xl bg-white p-4 shadow-card"
        >
          <Droplet size={18} className="text-forest-600" />
          <p className="mt-2 text-sm font-bold text-forest-950">65% {t.dashboard.humidityLabel}</p>
          <p className="text-xs text-ink-500">{t.dashboard.soilLabel}</p>
        </motion.div>
      </div>

      {recent.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-forest-950">{t.dashboard.recentScans}</h2>
            <Link href="/history" className="text-sm font-semibold text-forest-600">
              {t.common.viewAll}
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recent.map((item) => (
              <div key={item.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card">
                <div
                  className="h-11 w-11 shrink-0 rounded-xl"
                  style={{ backgroundColor: item.thumbnailColor || '#3E7A4A' }}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-forest-950">
                    {item.crop} · {item.diseaseName}
                  </p>
                  <p className="text-xs text-ink-500">
                    {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="mt-6 flex items-center justify-between rounded-full bg-forest-900 px-5 py-3 text-xs font-semibold text-leaf-300">
        <span className="flex items-center gap-1.5">
          <WifiOff size={13} /> {isOnline ? t.common.readyOffline : t.common.offlineReady}
        </span>
        <span className="flex items-center gap-1.5 text-mint-100/50">
          <Cpu size={13} /> {t.common.gemmaLocal}
        </span>
      </div>
    </div>
  );
}
