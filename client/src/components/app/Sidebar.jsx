'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ScanLine, History, WifiOff, Wifi } from 'lucide-react';
import LeafMark from '@/components/ui/LeafMark';
import { useAppContext } from '@/lib/context/AppContext';
import { cn } from '@/lib/utils/cn';

const NAV = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/scan', label: 'Scan Leaf', icon: ScanLine },
  { href: '/history', label: 'History', icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isOnline } = useAppContext();

  return (
    <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-r border-forest-900/8 bg-white/70 px-5 py-6 backdrop-blur-sm lg:flex">
      <Link href="/" className="flex items-center gap-2.5 px-1">
        <LeafMark size={34} />
        <span className="font-display text-lg font-bold text-forest-900">AgroGemma</span>
      </Link>

      <nav className="mt-10 flex flex-1 flex-col gap-1.5">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold transition-colors',
                active
                  ? 'bg-forest-800 text-mint-50 shadow-card'
                  : 'text-ink-700 hover:bg-forest-800/6'
              )}
            >
              <item.icon size={18} strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div
        className={cn(
          'flex items-center gap-2 rounded-xl px-3.5 py-3 text-xs font-semibold',
          isOnline ? 'bg-forest-800/6 text-forest-700' : 'bg-clay-100 text-clay-500'
        )}
      >
        {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
        {isOnline ? 'Online · Gemma runs locally' : 'Offline · Gemma AI Local'}
      </div>
    </aside>
  );
}
