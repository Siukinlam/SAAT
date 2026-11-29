import { SAAT_TYPES, type SAATCode } from '@/lib/types';
import { cn } from '@/lib/utils';

export function getArchetypeImagePath(code: SAATCode): string {
  return `/archetypes/${code}.webp`;
}

interface ArchetypePortraitProps {
  code: SAATCode;
  size?: number;
  priority?: boolean;
  className?: string;
  alt?: string;
}

export function ArchetypePortrait({
  code,
  size = 160,
  priority = false,
  className = '',
  alt,
}: ArchetypePortraitProps) {
  const archetype = SAAT_TYPES[code];
  const resolvedAlt =
    alt ??
    `${archetype.name.en} (${code.replace(/-/g, '')}) academic archetype character`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={getArchetypeImagePath(code)}
      alt={resolvedAlt}
      width={512}
      height={512}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      style={
        className
          ? { maxWidth: '100%', maxHeight: '100%' }
          : { width: size, height: size, maxWidth: '100%', maxHeight: '100%' }
      }
      className={cn('select-none object-contain', className)}
    />
  );
}
