'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ScanLine, History } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useT } from '@/lib/i18n/useT';

export default function BottomNav() {
  const pathname = usePathname();
  const t = useT();

  const NAV = [
    { href: '/dashboard', label: t.nav.home, icon: Home },
    { href: '/scan', label: t.nav.scan, icon: ScanLine },
    { href: '/history', label: t.nav.history, icon: History },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/8 bg-white/90 px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 rounded-xl px-4 py-1.5 text-[11px] font-semibold transition-colors',
                active ? 'text-forest-800' : 'text-ink-300'
              )}
            >
              <span
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full transition-colors',
                  active && 'bg-forest-800 text-mint-50'
                )}
              >
                <item.icon size={18} strokeWidth={2} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
