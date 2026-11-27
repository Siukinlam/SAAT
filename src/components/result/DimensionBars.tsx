'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import { DIMENSIONS, type DimensionScores } from '@/lib/types';

interface DimensionBarsProps {
  scores: DimensionScores;
}

export function DimensionBars({ scores }: DimensionBarsProps) {
  const { locale, tr } = useLocale();
  const values = [scores.d1, scores.d2, scores.d3, scores.d4];

  return (
    <div className="space-y-6">
      {DIMENSIONS.map((dim, i) => {
        const val = Math.max(0, Math.min(1, values[i]));
        const isRight = val > 0.5;
        const isBalanced = Math.abs(val - 0.5) <= 0.04;
        const leftPct = Math.round((1 - val) * 100);
        const rightPct = Math.round(val * 100);
        const dominantPct = isRight ? rightPct : leftPct;
        const dominantPole = isRight ? dim.right : dim.left;

        // Center-anchored bar coordinates (percentage of total track width)
        const fillLeft = isRight ? 50 : val * 100;
        const fillWidth = Math.abs(val - 0.5) * 100;
        const markerLeft = Math.min(98.5, Math.max(1.5, val * 100));

        const statusLabel = isBalanced
          ? locale === 'zh'
            ? `均衡 · ${dominantPct}%`
            : `Balanced · ${dominantPct}%`
          : `${tr(dominantPole.label)} · ${dominantPct}%`;

        return (
          <div key={dim.key} className="space-y-2">
            {/* Top label row */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: dim.colorHex }}
                />
                <span className="text-sm font-semibold text-[#181614] whitespace-nowrap">
                  {tr(dim.name)}
                </span>
              </div>
              <span
                className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border tabular-nums whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: dim.softBgHex,
                  borderColor: dim.borderHex,
                  color: dim.colorHex,
                }}
              >
                {statusLabel}
              </span>
            </div>

            {/* Center-anchored bipolar bar */}
            <div className="relative h-3.5 rounded-full bg-[#F3EFE7] border border-[#E6E0D4] overflow-hidden">
              {/* 50% equilibrium centerline */}
              <div
                className="absolute top-0 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#D5CCB9] z-10"
                aria-hidden="true"
              />

              {/* Directional fill growing outward from 50% center */}
              <div
                className="absolute top-0 bottom-0 transition-all duration-500 ease-out"
                style={{
                  left: `${fillLeft}%`,
                  width: `${Math.max(1.5, fillWidth)}%`,
                  backgroundColor: dim.colorHex,
                  opacity: isBalanced ? 0.55 : 0.85,
                }}
              />

              {/* Indicator pin */}
              <div
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white border-2 z-20 transition-all duration-500 ease-out"
                style={{
                  left: `${markerLeft}%`,
                  borderColor: dim.colorHex,
                }}
              />
            </div>

            {/* Opposing poles row */}
            <div className="flex items-start justify-between gap-4 text-xs">
              <div className={!isRight ? 'text-[#181614] font-medium' : 'text-[#847D73]'}>
                <span className="font-mono font-bold mr-1" style={{ color: !isRight ? dim.colorHex : undefined }}>
                  {dim.left.letter}
                </span>
                <span>{tr(dim.left.shortLabel)}</span>
                <span className="font-mono ml-1.5 text-[11px] opacity-75">{leftPct}%</span>
              </div>
              <div className={`text-right ${isRight ? 'text-[#181614] font-medium' : 'text-[#847D73]'}`}>
                <span className="font-mono mr-1.5 text-[11px] opacity-75">{rightPct}%</span>
                <span>{tr(dim.right.shortLabel)}</span>
                <span className="font-mono font-bold ml-1" style={{ color: isRight ? dim.colorHex : undefined }}>
                  {dim.right.letter}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
