'use client';

import Link from 'next/link';
import { Menu, UserCircle } from 'lucide-react';

export default function TopBar({ title = 'AgroGemma' }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 lg:hidden">
      <button aria-label="Menu" className="text-forest-900">
        <Menu size={22} />
      </button>
      <Link href="/dashboard" className="font-display text-lg font-bold text-forest-800">
        {title}
      </Link>
      <button aria-label="Account" className="text-forest-900">
        <UserCircle size={24} />
      </button>
    </div>
  );
}
