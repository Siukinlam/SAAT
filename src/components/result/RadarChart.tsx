'use client';

import { useState } from 'react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { DIMENSIONS, FAMILIES, getFamilyFromCode, type DimensionScores, type SAATCode } from '@/lib/types';

interface RadarChartProps {
  code: SAATCode;
  scores: DimensionScores;
}

interface PoleNode {
  letter: string;
  label: string;
  angleDeg: number;
  intensity: number; // 0..1
  colorHex: string;
}

export function RadarChart({ code, scores }: RadarChartProps) {
  const { tr } = useLocale();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const family = FAMILIES[getFamilyFromCode(code)];
  const width = 440;
  const height = 360;
  const cx = width / 2;
  const cy = height / 2;
  const radius = 94;
  const labelRadius = 118;

  // 8 poles arranged so opposite ends of each axis are 180° apart:
  // Top(-90)=S, Top-Right(-45)=R, Right(0)=T, Bottom-Right(45)=I,
  // Bottom(90)=D, Bottom-Left(135)=C, Left(180)=P, Top-Left(225)=E
  const poles: PoleNode[] = [
    {
      letter: DIMENSIONS[0].left.letter,
      label: tr(DIMENSIONS[0].left.shortLabel),
      angleDeg: -90,
      intensity: Math.max(0, Math.min(1, 1 - scores.d1)),
      colorHex: DIMENSIONS[0].colorHex,
    },
    {
      letter: DIMENSIONS[1].left.letter,
      label: tr(DIMENSIONS[1].left.shortLabel),
      angleDeg: -45,
      intensity: Math.max(0, Math.min(1, 1 - scores.d2)),
      colorHex: DIMENSIONS[1].colorHex,
    },
    {
      letter: DIMENSIONS[2].left.letter,
      label: tr(DIMENSIONS[2].left.shortLabel),
      angleDeg: 0,
      intensity: Math.max(0, Math.min(1, 1 - scores.d3)),
      colorHex: DIMENSIONS[2].colorHex,
    },
    {
      letter: DIMENSIONS[3].left.letter,
      label: tr(DIMENSIONS[3].left.shortLabel),
      angleDeg: 45,
      intensity: Math.max(0, Math.min(1, 1 - scores.d4)),
      colorHex: DIMENSIONS[3].colorHex,
    },
    {
      letter: DIMENSIONS[0].right.letter,
      label: tr(DIMENSIONS[0].right.shortLabel),
      angleDeg: 90,
      intensity: Math.max(0, Math.min(1, scores.d1)),
      colorHex: DIMENSIONS[0].colorHex,
    },
    {
      letter: DIMENSIONS[1].right.letter,
      label: tr(DIMENSIONS[1].right.shortLabel),
      angleDeg: 135,
      intensity: Math.max(0, Math.min(1, scores.d2)),
      colorHex: DIMENSIONS[1].colorHex,
    },
    {
      letter: DIMENSIONS[2].right.letter,
      label: tr(DIMENSIONS[2].right.shortLabel),
      angleDeg: 180,
      intensity: Math.max(0, Math.min(1, scores.d3)),
      colorHex: DIMENSIONS[2].colorHex,
    },
    {
      letter: DIMENSIONS[3].right.letter,
      label: tr(DIMENSIONS[3].right.shortLabel),
      angleDeg: 225,
      intensity: Math.max(0, Math.min(1, scores.d4)),
      colorHex: DIMENSIONS[3].colorHex,
    },
  ];

  const polar = (angleDeg: number, r: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const ringLevels = [0.25, 0.5, 0.75, 1.0];
  const ringPolygons = ringLevels.map((lvl) =>
    poles.map((p) => {
      const pt = polar(p.angleDeg, radius * lvl);
      return `${pt.x},${pt.y}`;
    }).join(' ')
  );

  // Keep a small 12% visual hub floor so opposing low poles never pinch to zero
  const dataPoints = poles.map((p) => {
    const dist = radius * (0.12 + 0.88 * p.intensity);
    return polar(p.angleDeg, dist);
  });
  const dataPolygon = dataPoints.map((pt) => `${pt.x},${pt.y}`).join(' ');

  const hovered = hoveredIdx !== null ? poles[hoveredIdx] : null;

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[440px] h-auto select-none"
        role="img"
        aria-label={`Eight-pole radar chart for ${code}`}
      >
        {/* Concentric octagonal reference rings */}
        {ringPolygons.map((pts, i) => (
          <polygon
            key={i}
            points={pts}
            fill={i === 1 ? 'rgba(243, 239, 231, 0.35)' : 'none'}
            stroke={i === 1 ? '#D5CCB9' : '#E6E0D4'}
            strokeWidth={i === 3 ? 1.25 : 1}
            strokeDasharray={i === 1 ? '3 3' : undefined}
          />
        ))}

        {/* Four opposing axis spokes */}
        {[0, 1, 2, 3].map((i) => {
          const p1 = polar(poles[i].angleDeg, radius);
          const p2 = polar(poles[i + 4].angleDeg, radius);
          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#E6E0D4"
              strokeWidth={1}
            />
          );
        })}

        {/* 50% ring reference badge */}
        <text
          x={cx + 4}
          y={cy - radius * 0.5 - 3}
          fontSize="9"
          fill="#847D73"
          fontFamily="var(--font-mono)"
        >
          50%
        </text>

        {/* Data polygon */}
        <polygon
          points={dataPolygon}
          fill={family.accentHex}
          fillOpacity={0.16}
          stroke={family.accentHex}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Vertex dots */}
        {dataPoints.map((pt, i) => {
          const pole = poles[i];
          const isDominant = pole.intensity >= 0.5;
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={pole.letter}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : isDominant ? 4.5 : 3.2}
                fill={isDominant ? pole.colorHex : '#FFFFFF'}
                stroke={pole.colorHex}
                strokeWidth={isDominant ? 2 : 1.5}
              />
              {/* Larger invisible hit target for easy hover */}
              <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />
            </g>
          );
        })}

        {/* Pole labels around perimeter */}
        {poles.map((pole, i) => {
          const pos = polar(pole.angleDeg, labelRadius);
          const isDominant = pole.intensity > 0.5;
          const cos = Math.cos((pole.angleDeg * Math.PI) / 180);
          const sin = Math.sin((pole.angleDeg * Math.PI) / 180);

          let textAnchor: 'start' | 'middle' | 'end' = 'middle';
          if (cos > 0.3) textAnchor = 'start';
          else if (cos < -0.3) textAnchor = 'end';

          let yOffset = 4;
          if (sin < -0.8) yOffset = -4;
          else if (sin > 0.8) yOffset = 12;

          return (
            <g
              key={pole.letter}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <text
                x={pos.x}
                y={pos.y + yOffset}
                textAnchor={textAnchor}
                fontSize="12"
                fontWeight={isDominant ? 700 : 500}
                fill={isDominant ? '#181614' : '#847D73'}
              >
                <tspan
                  fontFamily="var(--font-mono)"
                  fontWeight={700}
                  fill={isDominant ? pole.colorHex : '#847D73'}
                >
                  {pole.letter}
                </tspan>
                <tspan> · {pole.label}</tspan>
              </text>
              <text
                x={pos.x}
                y={pos.y + yOffset + 14}
                textAnchor={textAnchor}
                fontSize="10"
                fontFamily="var(--font-mono)"
                fill={isDominant ? pole.colorHex : '#A39C92'}
              >
                {Math.round(pole.intensity * 100)}%
              </text>
            </g>
          );
        })}
      </svg>

      {/* Subtle hover readout */}
      <div className="h-6 flex items-center justify-center">
        {hovered ? (
          <span className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-[#F3EFE7] border border-[#E6E0D4] text-[#181614]">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: hovered.colorHex }}
            />
            <span>
              {hovered.letter} · {hovered.label}: {Math.round(hovered.intensity * 100)}%
            </span>
          </span>
        ) : (
          <span className="text-[11px] font-mono text-[#847D73]">
            {code.replace(/-/g, ' · ')}
          </span>
        )}
      </div>
    </div>
  );
}
