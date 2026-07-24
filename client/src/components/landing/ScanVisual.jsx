'use client';

import { motion } from 'framer-motion';

const TAGS = [
  { label: 'Health Score', value: '84%', top: '12%', left: '4%', delay: 0.2 },
  { label: 'Leaf Temp', value: '29.1°C', top: '30%', left: '78%', delay: 0.5 },
  { label: 'Pest / Disease', value: 'None detected', top: '68%', left: '2%', delay: 0.8 },
  { label: 'Photosynthesis', value: 'High', top: '82%', left: '70%', delay: 1.1 },
];

export default function ScanVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* concentric rings echoing the brand mark */}
      <div className="absolute inset-0 rounded-full border border-leaf-300/30" />
      <div className="absolute inset-[8%] rounded-full border border-leaf-300/20" />
      <div className="absolute inset-[16%] rounded-full bg-forest-900/90 shadow-card-lg" />

      <div className="absolute inset-[16%] overflow-hidden rounded-full">
        {/* leaf illustration */}
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <defs>
            <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7FCB86" />
              <stop offset="100%" stopColor="#2C7A44" />
            </linearGradient>
          </defs>
          <path
            d="M100 20C55 20 25 55 25 100c0 40 28 72 55 84 12-58 20-108 20-164Z"
            fill="url(#leafGrad)"
            opacity="0.95"
          />
          <path d="M100 30 C 96 90, 92 140, 80 182" stroke="#123524" strokeWidth="1.4" fill="none" opacity="0.6" />
          {[45, 65, 90, 115, 140].map((y, i) => (
            <path
              key={y}
              d={`M${94 - i * 2} ${y} C 70 ${y - 6}, 55 ${y - 2}, 42 ${y - 10}`}
              stroke="#123524"
              strokeWidth="1"
              fill="none"
              opacity="0.4"
            />
          ))}
        </svg>

        {/* scan sweep */}
        <motion.div
          className="absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-leaf-400/60 to-transparent"
          animate={{ y: ['-40%', '140%'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(18,53,36,0.15)_100%)]" />
      </div>

      {/* pulsing scan ring */}
      <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-leaf-400 animate-pulse-ring" />

      {/* floating data readouts */}
      {TAGS.map((tag) => (
        <motion.div
          key={tag.label}
          className="absolute rounded-lg border border-leaf-300/30 bg-forest-950/80 px-3 py-1.5 font-mono text-[10px] leading-tight text-leaf-200 backdrop-blur-sm shadow-card sm:text-[11px]"
          style={{ top: tag.top, left: tag.left }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: tag.delay, duration: 0.6 }}
        >
          <div className="text-leaf-400/80">{tag.label}</div>
          <div className="font-semibold text-mint-50">{tag.value}</div>
        </motion.div>
      ))}
    </div>
  );
}
