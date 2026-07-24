'use client';

import { motion } from 'framer-motion';

const STATS = [
  { value: '40%', label: 'of smallholder harvests can be lost to pests and disease caught too late' },
  { value: '2G', label: 'is still the only signal in many rural farming communities' },
  { value: '0', label: 'network calls needed once AgroGemma is installed on a phone' },
];

export default function Problem() {
  return (
    <section className="border-y border-forest-900/5 bg-white/60 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest-600">The gap</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
            Expert advice usually arrives after the field is already lost.
          </h2>
          <p className="mt-4 text-ink-500">
            Agricultural extension officers are stretched thin, and cloud-based diagnosis apps
            fall over the moment a farm loses signal — which, for most rural growers, is most of
            the time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-forest-900/8 bg-mint-50 p-6"
            >
              <div className="font-display text-4xl font-extrabold text-forest-700">
                {stat.value}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
