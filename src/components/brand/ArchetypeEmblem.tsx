import { FAMILIES, getFamilyFromCode, type SAATCode, type Dim1, type Dim2, type Dim3, type Dim4 } from '@/lib/types';

interface ArchetypeEmblemProps {
  code: SAATCode;
  size?: number;
  className?: string;
}

export function ArchetypeEmblem({ code, size = 56, className = '' }: ArchetypeEmblemProps) {
  const [d1, d2, d3, d4] = code.split('-') as [Dim1, Dim2, Dim3, Dim4];
  const family = FAMILIES[getFamilyFromCode(code)];
  const accent = family.accentHex;
  const soft = family.softBgHex;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle tinted background plate */}
      <rect x="2" y="2" width="60" height="60" rx="14" fill={soft} stroke={family.borderHex} strokeWidth="1.2" />

      {/* Axis 1: S (Steady architectural frame) vs D (Dynamic orbital arcs) */}
      {d1 === 'S' ? (
        <g stroke={accent} strokeWidth="1.25" strokeOpacity="0.65">
          <rect x="11" y="11" width="42" height="42" rx="4" />
          <path d="M11 20 H15 M49 20 H53 M11 44 H15 M49 44 H53" strokeOpacity="0.45" />
        </g>
      ) : (
        <g stroke={accent} strokeWidth="1.25" strokeOpacity="0.65">
          <circle cx="32" cy="32" r="21" strokeDasharray="6 4" />
          <path d="M13 24 A21 21 0 0 1 40 13" strokeWidth="1.8" strokeOpacity="0.85" />
          <path d="M51 40 A21 21 0 0 1 24 51" strokeWidth="1.8" strokeOpacity="0.85" />
        </g>
      )}

      {/* Axis 2: R (Rational faceted lattice) vs C (Creative flowing petals) */}
      {d2 === 'R' ? (
        <g stroke={accent} strokeWidth="1.5">
          <polygon points="32,14 50,32 32,50 14,32" fill={accent} fillOpacity="0.06" />
          <line x1="32" y1="14" x2="32" y2="50" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="14" y1="32" x2="50" y2="32" strokeOpacity="0.4" strokeWidth="1" />
        </g>
      ) : (
        <g stroke={accent} strokeWidth="1.45">
          <path
            d="M32 14 C42 20, 44 26, 50 32 C44 38, 42 44, 32 50 C22 44, 20 38, 14 32 C20 26, 22 20, 32 14 Z"
            fill={accent}
            fillOpacity="0.07"
          />
          <ellipse cx="32" cy="32" rx="16" ry="8" transform="rotate(-35 32 32)" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="32" cy="32" rx="16" ry="8" transform="rotate(35 32 32)" strokeOpacity="0.45" strokeWidth="1" />
        </g>
      )}

      {/* Axis 3: T (Theoretical nested inquiry rings) vs P (Practical structural bridge nodes) */}
      {d3 === 'T' ? (
        <g stroke={accent}>
          <circle cx="32" cy="32" r="9.5" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="32" cy="32" r="4.5" strokeWidth="1.2" strokeOpacity="0.75" />
        </g>
      ) : (
        <g>
          <rect x="24" y="24" width="16" height="16" rx="3" fill="#FFFFFF" fillOpacity="0.85" stroke={accent} strokeWidth="1.5" />
          <circle cx="24" cy="24" r="2.2" fill={accent} />
          <circle cx="40" cy="24" r="2.2" fill={accent} />
          <circle cx="24" cy="40" r="2.2" fill={accent} />
          <circle cx="40" cy="40" r="2.2" fill={accent} />
        </g>
      )}

      {/* Axis 4: I (Internal enclosed anchor) vs E (External radiant beacons) */}
      {d4 === 'I' ? (
        <g>
          <circle cx="32" cy="32" r="2.8" fill={accent} />
        </g>
      ) : (
        <g>
          <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" stroke={accent} strokeWidth="1.6" />
          <circle cx="32" cy="9" r="2" fill={accent} />
          <circle cx="55" cy="32" r="2" fill={accent} />
          <circle cx="32" cy="55" r="2" fill={accent} />
          <circle cx="9" cy="32" r="2" fill={accent} />
        </g>
      )}
    </svg>
  );
}
