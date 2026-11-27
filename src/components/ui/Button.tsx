import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'outline' | 'ghost' | 'secondary' | 'paper';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  className,
  variant = 'default',
  size = 'md',
  type = 'button',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-45 disabled:pointer-events-none cursor-pointer active:translate-y-[0.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2D4A]/30';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    default:
      'bg-[#1E2D4A] text-[#FAF8F4] hover:bg-[#142038] shadow-sm shadow-[#1E2D4A]/15',
    primary:
      'bg-[#1E2D4A] text-[#FAF8F4] hover:bg-[#142038] shadow-sm shadow-[#1E2D4A]/15',
    secondary:
      'bg-[#F3EFE7] text-[#181614] border border-[#E6E0D4] hover:bg-[#EAE4D8] hover:border-[#D5CCB9]',
    outline:
      'bg-white/80 text-[#181614] border border-[#D5CCB9] hover:bg-[#F3EFE7] hover:border-[#1E2D4A]/40',
    ghost:
      'text-[#56514A] hover:text-[#181614] hover:bg-[#F3EFE7]',
    paper:
      'bg-[#FAF8F4] text-[#1E2D4A] hover:bg-white shadow-sm',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-3.5 py-2 text-xs rounded-lg tracking-wide',
    md: 'px-5 py-2.5 text-sm rounded-xl',
    lg: 'px-7 py-3.5 text-base rounded-xl',
  };

  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
