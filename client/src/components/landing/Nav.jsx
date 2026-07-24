'use client';

import { useState } from 'react';
import { Menu, X, WifiOff } from 'lucide-react';
import LeafMark from '@/components/ui/LeafMark';
import Button from '@/components/ui/Button';

const LINKS = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#tech', label: 'Built with Gemma' },
  { href: '#demo', label: 'Demo' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-900/5 bg-mint-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#top" className="flex items-center gap-2.5">
          <LeafMark size={36} />
          <span className="font-display text-lg font-bold text-forest-900">AgroGemma</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-forest-800"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="flex items-center gap-1.5 rounded-full bg-forest-800/5 px-3 py-1.5 text-xs font-semibold text-forest-700">
            <WifiOff size={13} /> Works offline
          </span>
          <Button href="/dashboard" size="md">
            Launch app
          </Button>
        </div>

        <button
          className="rounded-full p-2 text-forest-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-forest-900/5 bg-mint-50 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button href="/dashboard" size="md" className="mt-2 w-full">
              Launch app
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
