import { DIMENSIONS, type SAATCode } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CodeTilesProps {
  code: SAATCode;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function CodeTiles({ code, size = 'md', className }: CodeTilesProps) {
  const letters = code.split('-');

  const sizeMap: Record<NonNullable<CodeTilesProps['size']>, string> = {
    xs: 'w-6 h-7 text-xs rounded-md',
    sm: 'w-7 h-8 text-sm rounded-lg',
    md: 'w-9 h-10 text-base rounded-lg',
    lg: 'w-12 h-14 text-2xl rounded-xl',
  };

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      {letters.map((letter, idx) => {
        const dim = DIMENSIONS[idx];
        return (
          <span
            key={idx}
            className={cn(
              'font-mono font-bold flex items-center justify-center border transition-colors',
              sizeMap[size]
            )}
            style={{
              backgroundColor: dim.softBgHex,
              borderColor: dim.borderHex,
              color: dim.colorHex,
            }}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
}
