'use client';

import { motion } from 'framer-motion';
import { WifiOff, Languages, ShieldCheck, History, Camera, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: WifiOff,
    title: 'Offline-first, always',
    copy: 'Every diagnosis runs locally. Turn the wifi off mid-scan and nothing breaks — that\u2019s the whole point.',
  },
  {
    icon: Sparkles,
    title: 'Powered by Gemma',
    copy: 'A quantized Gemma model tuned on crop-disease imagery ships inside the app itself, not a server.',
  },
  {
    icon: Languages,
    title: 'Speaks the farmer\u2019s language',
    copy: 'Results are read aloud in English, Pidgin, or Yoruba — no reliance on written literacy.',
  },
  {
    icon: History,
    title: 'A running field record',
    copy: 'Every scan is saved locally with severity and confidence, so patterns across a season are easy to spot.',
  },
  {
    icon: Camera,
    title: 'Guided capture',
    copy: 'On-screen framing and lighting tips mean a first-time user still gets a usable photo.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by design',
    copy: 'Photos never leave the device unless the farmer chooses to sync a backup once back online.',
  },
];

export default function Features() {
  return (
    <section id="features" className="border-y border-forest-900/5 bg-white/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest-600">
            What it does
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
            Built for the realities of a farm, not a demo booth.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl border border-forest-900/8 bg-mint-50 p-6 transition-colors hover:border-forest-600/30"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800/8 text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-mint-50">
                <f.icon size={20} strokeWidth={1.8} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-forest-950">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
