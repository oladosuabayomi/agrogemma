import { cn } from '@/lib/utils/cn';

export default function Badge({ children, className, icon: Icon, tone = 'default' }) {
  const tones = {
    default: 'bg-white text-forest-700 border border-forest-800/10',
    solid: 'bg-forest-800 text-mint-50',
    soft: 'bg-leaf-200/70 text-forest-800',
    clay: 'bg-clay-100 text-clay-500',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide',
        tones[tone],
        className
      )}
    >
      {Icon ? <Icon size={13} strokeWidth={2.5} /> : null}
      {children}
    </span>
  );
}
