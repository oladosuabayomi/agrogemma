import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

const variants = {
  primary:
    'bg-forest-700 text-mint-50 hover:bg-forest-800 shadow-card hover:shadow-card-lg',
  secondary:
    'bg-white text-forest-800 border border-forest-800/10 hover:border-forest-800/25',
  ghost: 'bg-transparent text-forest-800 hover:bg-forest-800/5',
  inverse: 'bg-mint-50 text-forest-900 hover:bg-white',
};

const sizes = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base',
};

export default function Button({
  as: As = 'button',
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.97]',
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  const Comp = As;
  return (
    <Comp className={classes} {...props}>
      {children}
    </Comp>
  );
}
