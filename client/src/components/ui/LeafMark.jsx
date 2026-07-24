import { cn } from '@/lib/utils/cn';

export default function LeafMark({ className, size = 40 }) {
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center rounded-[28%] bg-gradient-to-br from-forest-700 to-forest-900',
        className
      )}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-[12%] rounded-full border border-leaf-300/40" />
      <div className="absolute inset-[22%] rounded-full bg-mint-50/95" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="relative"
        style={{ width: size * 0.42, height: size * 0.42 }}
      >
        <path
          d="M12 2C7 2 3 6 3 12c0 4.5 3 8 6 9.5C10 15 12 10 12 2Z"
          fill="#5FB86B"
          stroke="#123524"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path d="M12 3.5V21" stroke="#123524" strokeWidth="1" strokeLinecap="round" />
        <path d="M12 8L8.5 6M12 12.5L8 10.5M12 17L9 15.5" stroke="#123524" strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    </div>
  );
}
