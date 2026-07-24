'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const POINTS = [
  {
    title: 'Small enough to run in a pocket',
    copy:
      'A quantized Gemma checkpoint is compact enough to sit on a mid-range Android phone and still respond in seconds.',
  },
  {
    title: 'Multimodal from the start',
    copy:
      'Gemma\u2019s vision-language capability reads the leaf image directly and reasons about it in plain language — no separate classifier bolted on.',
  },
  {
    title: 'Open weights, on-device control',
    copy:
      'Because the weights are open, the model can be fine-tuned on regional crop imagery and shipped inside the app itself.',
  },
  {
    title: 'Fast enough for a real conversation',
    copy:
      'Low-latency local inference is what makes speaking the diagnosis back in Pidgin or Yoruba feel instant instead of robotic.',
  },
];

export default function TechSection() {
  return (
    <section id="tech" className="relative overflow-hidden bg-forest-950 py-20 text-mint-50 sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-leaf-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-forest-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-leaf-400">
              Why Gemma
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              The model choice is the product decision.
            </h2>
            <p className="mt-4 max-w-md text-mint-100/70">
              AgroGemma only works as an offline tool because Gemma can run entirely on the
              device it&rsquo;s installed on. That single constraint shaped every screen in the app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-leaf-400/30 bg-white/5 px-4 py-2 font-mono text-xs">
                On-device inference
              </span>
              <span className="rounded-full border border-leaf-400/30 bg-white/5 px-4 py-2 font-mono text-xs">
                Quantized weights
              </span>
              <span className="rounded-full border border-leaf-400/30 bg-white/5 px-4 py-2 font-mono text-xs">
                Vision + language
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {POINTS.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf-500/20 text-leaf-400">
                  <Check size={16} strokeWidth={2.5} />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mint-100/60">{point.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
