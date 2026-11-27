import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'navy' | 'success' | 'warning' | 'outline' | 'linen';
  size?: 'sm' | 'md';
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  ...props
}: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps['variant']>, string> = {
    default: 'bg-[#EEF3F8] text-[#1E2D4A] border border-[#C8D7E6]',
    navy: 'bg-[#1E2D4A] text-[#FAF8F4]',
    success: 'bg-[#EDF5F0] text-[#1E4B37] border border-[#C2DEC9]',
    warning: 'bg-[#FBF4E8] text-[#7C5012] border border-[#E9D5B0]',
    outline: 'border border-[#D5CCB9] text-[#56514A] bg-white/70',
    linen: 'bg-[#F3EFE7] text-[#56514A] border border-[#E6E0D4]',
  };

  const sizes: Record<NonNullable<BadgeProps['size']>, string> = {
    sm: 'px-2.5 py-0.5 text-[11px] tracking-wide',
    md: 'px-3 py-1 text-xs tracking-wide',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
