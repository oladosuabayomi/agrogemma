'use client';

import { motion } from 'framer-motion';
import { Camera, Cpu, ClipboardList, Volume2 } from 'lucide-react';

const STEPS = [
  {
    icon: Camera,
    title: 'Scan the leaf',
    copy: 'Frame the crop in natural light. The camera guide checks focus and framing before the shot is taken.',
  },
  {
    icon: Cpu,
    title: 'Gemma analyzes on-device',
    copy: 'A quantized Gemma model runs the image through inference locally — no upload, no waiting on a network.',
  },
  {
    icon: ClipboardList,
    title: 'Get a clear diagnosis',
    copy: 'Crop, disease, severity, confidence score, and the exact visual signs that led to the call.',
  },
  {
    icon: Volume2,
    title: 'Hear what to do next',
    copy: 'Recommended actions are read aloud in Pidgin or Yoruba, so literacy is never a barrier to acting fast.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest-600">
            The flow
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
            From a blurry worry to a clear next step in under a minute.
          </h2>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-forest-900/15 to-transparent lg:block" />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative"
            >
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-900 text-mint-50 shadow-card-lg">
                <step.icon size={26} strokeWidth={1.8} />
              </div>
              <div className="mt-5 font-mono text-xs text-forest-500">
                Step {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-forest-950">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
