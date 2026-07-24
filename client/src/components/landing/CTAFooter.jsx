'use client';

import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import LeafMark from '@/components/ui/LeafMark';

export default function CTAFooter() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-display text-3xl font-bold text-forest-950 sm:text-4xl">
          Give every farmer a second opinion — no signal required.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-500">
          AgroGemma is free to try right now. Scan a leaf, kill your wifi, and see the diagnosis
          come back anyway.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/dashboard" size="lg">
            Launch AgroGemma <ArrowRight size={18} />
          </Button>
        </div>
      </div>

      <footer className="mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-forest-900/8 px-6 pt-8 text-sm text-ink-500 sm:flex-row">
        <div className="flex items-center gap-2">
          <LeafMark size={26} />
          <span className="font-display font-bold text-forest-900">AgroGemma</span>
        </div>
        <p>Empowering farmers with local AI intelligence.</p>
        <p className="font-mono text-xs text-ink-300">Built on Gemma</p>
      </footer>
    </section>
  );
}
