'use client';

import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, WifiOff } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ScanVisual from '@/components/landing/ScanVisual';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-radial-fade pb-20 pt-16 sm:pt-24">
      <div className="grain-overlay" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <Badge tone="soft" className="mb-6">
            No signal? No problem.
          </Badge>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-forest-950 sm:text-5xl lg:text-[3.4rem]">
            A crop clinic that fits
            <span className="relative mx-2 inline-block text-forest-600">
              in a pocket
              <svg
                className="absolute -bottom-1 left-0 w-full"
                height="8"
                viewBox="0 0 200 8"
                fill="none"
              >
                <path d="M2 6C40 2 160 2 198 6" stroke="#7FCB86" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
            — and never needs a network.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">
            Point a phone camera at a sick leaf and AgroGemma tells the farmer what&rsquo;s wrong,
            how bad it is, and what to do next — spoken back in Pidgin or Yoruba. The whole
            diagnosis runs on-device with Gemma, so a weak signal in the field never gets in the
            way of a harvest.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href="/dashboard" size="lg">
              Try the live demo <ArrowRight size={18} />
            </Button>
            <Button href="#how-it-works" variant="secondary" size="lg">
              <PlayCircle size={18} /> See how it works
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-500">
            <div className="flex items-center gap-2">
              <WifiOff size={16} className="text-forest-600" />
              100% on-device inference
            </div>
            <div className="h-1 w-1 rounded-full bg-ink-300" />
            <div>3 spoken languages</div>
            <div className="h-1 w-1 rounded-full bg-ink-300" />
            <div>Built on Gemma 4</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        >
          <ScanVisual />
        </motion.div>
      </div>
    </section>
  );
}
