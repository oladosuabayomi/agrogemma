import { SEVERITY_STYLES } from '@/data/diseaseKnowledge';
import { cn } from '@/lib/utils/cn';

export default function SeverityBadge({ severity, className }) {
  const style = SEVERITY_STYLES[severity] || SEVERITY_STYLES.normal;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
        style.badge,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', style.dot)} />
      {style.label}
    </span>
  );
}
