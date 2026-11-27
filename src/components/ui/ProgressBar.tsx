import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  accentHex?: string;
}

export function ProgressBar({ value, className, accentHex = '#1E2D4A' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className={cn(
        'w-full h-1.5 bg-[#EAE4D8] rounded-full overflow-hidden',
        className
      )}
    >
      <div
        className="h-full rounded-full transition-all duration-300 ease-out"
        style={{ width: `${clamped}%`, backgroundColor: accentHex }}
      />
    </div>
  );
}
