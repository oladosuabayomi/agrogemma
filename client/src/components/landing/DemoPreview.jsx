'use client';

import { motion } from 'framer-motion';
import { Camera, Image as ImageIcon, Sun, Droplet, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import LeafMark from '@/components/ui/LeafMark';

export default function DemoPreview() {
  return (
    <section id="demo" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest-600">
            Try it now
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
            This isn&rsquo;t a mockup. It&rsquo;s the actual app.
          </h2>
          <p className="mt-4 max-w-md text-ink-500">
            Everything past this button is fully wired up — camera capture, the on-device
            analysis flow, saved history, and voice playback. Switch off your wifi mid-scan and
            watch nothing change.
          </p>
          <div className="mt-8">
            <Button href="/dashboard" size="lg">
              Launch the live app <ArrowRight size={18} />
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="device-frame w-[290px] rounded-[2.5rem] bg-mint-50 p-3">
            <div className="rounded-[1.9rem] bg-mint-50 px-4 pb-5 pt-4">
              <div className="mb-4 flex items-center justify-between">
                <LeafMark size={26} />
                <div className="h-7 w-7 rounded-full bg-forest-800/10" />
              </div>
              <h3 className="font-display text-lg font-bold text-forest-950">
                Good Morning 👋
              </h3>
              <p className="mt-0.5 text-xs text-ink-500">What would you like to diagnose today?</p>

              <div className="mt-4 flex gap-2">
                {['English', 'Pidgin', 'Yoruba'].map((l, i) => (
                  <span
                    key={l}
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                      i === 0 ? 'bg-forest-800 text-mint-50' : 'bg-forest-800/8 text-ink-500'
                    }`}
                  >
                    {l}
                  </span>
                ))}
              </div>

              <div className="mt-4 rounded-2xl bg-gradient-to-br from-forest-700 to-forest-900 p-4 text-mint-50">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <Camera size={16} />
                </div>
                <p className="mt-3 text-sm font-bold">Scan Crop Leaf</p>
                <p className="text-[11px] text-mint-100/70">Instant AI diagnosis via camera</p>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl bg-white p-4 shadow-card">
                <div>
                  <p className="text-sm font-bold text-forest-950">Choose From Gallery</p>
                  <p className="text-[11px] text-ink-500">Analyze existing photos</p>
                </div>
                <ImageIcon size={18} className="text-forest-700" />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white p-3 shadow-card">
                  <Sun size={14} className="text-clay-500" />
                  <p className="mt-1 text-[10px] text-ink-500">32°C · Optimal</p>
                </div>
                <div className="rounded-xl bg-white p-3 shadow-card">
                  <Droplet size={14} className="text-forest-600" />
                  <p className="mt-1 text-[10px] text-ink-500">65% · Good</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-full bg-forest-900 px-4 py-2 text-[10px] font-semibold text-leaf-300">
                <span>● Offline Ready</span>
                <span className="text-mint-100/50">Gemma AI Local</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
