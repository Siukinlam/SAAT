'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import {
  DIMENSIONS,
  FAMILIES,
  SAAT_CODE_LIST,
  SAAT_TYPES,
  type ArchetypeFamily,
  type Dim1,
  type Dim2,
  type Dim3,
  type Dim4,
} from '@/lib/types';
import { ArchetypePortrait } from '@/components/brand/ArchetypePortrait';
import { CodeTiles } from '@/components/brand/CodeTiles';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type FamilyFilter = 'all' | ArchetypeFamily;

export function TypesAtlasClient() {
  const { tr } = useLocale();
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('all');
  const [d1, setD1] = useState<'any' | Dim1>('any');
  const [d2, setD2] = useState<'any' | Dim2>('any');
  const [d3, setD3] = useState<'any' | Dim3>('any');
  const [d4, setD4] = useState<'any' | Dim4>('any');

  const hasFilters =
    familyFilter !== 'all' || d1 !== 'any' || d2 !== 'any' || d3 !== 'any' || d4 !== 'any';

  const resetAll = () => {
    setFamilyFilter('all');
    setD1('any');
    setD2('any');
    setD3('any');
    setD4('any');
  };

  const filteredCodes = SAAT_CODE_LIST.filter((code) => {
    const t = SAAT_TYPES[code];
    if (familyFilter !== 'all' && t.family !== familyFilter) return false;
    const [p1, p2, p3, p4] = code.split('-') as [Dim1, Dim2, Dim3, Dim4];
    if (d1 !== 'any' && p1 !== d1) return false;
    if (d2 !== 'any' && p2 !== d2) return false;
    if (d3 !== 'any' && p3 !== d3) return false;
    if (d4 !== 'any' && p4 !== d4) return false;
    return true;
  });

  const axisControls: {
    dim: (typeof DIMENSIONS)[number];
    value: string;
    onChange: (val: string) => void;
  }[] = [
    { dim: DIMENSIONS[0], value: d1, onChange: (v) => setD1(v as 'any' | Dim1) },
    { dim: DIMENSIONS[1], value: d2, onChange: (v) => setD2(v as 'any' | Dim2) },
    { dim: DIMENSIONS[2], value: d3, onChange: (v) => setD3(v as 'any' | Dim3) },
    { dim: DIMENSIONS[3], value: d4, onChange: (v) => setD4(v as 'any' | Dim4) },
  ];

  return (
    <main className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E6E0D4] pb-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(UI_COPY.atlas.eyebrow)}
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#181614] tracking-tight">
              {tr(UI_COPY.atlas.title)}
            </h1>
            <p className="text-base text-[#56514A] leading-relaxed">
              {tr(UI_COPY.atlas.subtitle)}
            </p>
          </div>
          <Link href="/test" className="no-underline shrink-0">
            <Button size="md" variant="primary">
              <span>{tr(UI_COPY.hero.primaryCta)}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Filter Workbench */}
        <div className="rounded-2xl bg-white border border-[#E6E0D4] p-5 sm:p-6 space-y-5">
          {/* Family Row */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFamilyFilter('all')}
              className={cn(
                'px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer',
                familyFilter === 'all'
                  ? 'bg-[#1E2D4A] text-[#FAF8F4] border-[#1E2D4A]'
                  : 'bg-[#FAF8F4] text-[#56514A] border-[#E6E0D4] hover:border-[#D5CCB9]'
              )}
            >
              {tr(UI_COPY.showcase.allFilter)}
            </button>
            {Object.values(FAMILIES).map((fam) => {
              const active = familyFilter === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setFamilyFilter(fam.id)}
                  className={cn(
                    'px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer inline-flex items-center gap-2',
                    active
                      ? 'shadow-2xs'
                      : 'bg-[#FAF8F4] text-[#56514A] border-[#E6E0D4] hover:bg-white'
                  )}
                  style={
                    active
                      ? {
                          backgroundColor: fam.softBgHex,
                          borderColor: fam.accentHex,
                          color: fam.textHex,
                        }
                      : undefined
                  }
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: fam.accentHex }}
                  />
                  <span>{tr(fam.name)}</span>
                  <span className="font-mono text-[10px] opacity-75">{fam.codePair}</span>
                </button>
              );
            })}
          </div>

          {/* Individual Axis Filter Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#F3EFE7]">
            {axisControls.map(({ dim, value, onChange }) => (
              <div
                key={dim.key}
                className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-2 space-y-1.5"
              >
                <div className="px-1.5 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-[#56514A]">
                    {tr(dim.name)}
                  </span>
                  <span className="text-[10px] font-mono text-[#847D73]">
                    {dim.left.letter}/{dim.right.letter}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => onChange('any')}
                    className={cn(
                      'py-1.5 px-2 rounded-lg text-[11px] font-medium cursor-pointer transition-all',
                      value === 'any'
                        ? 'bg-white text-[#181614] border border-[#D5CCB9] shadow-2xs'
                        : 'text-[#847D73] hover:text-[#181614]'
                    )}
                  >
                    {tr(UI_COPY.atlas.anyPole)}
                  </button>
                  {[dim.left, dim.right].map((pole) => {
                    const selected = value === pole.letter;
                    return (
                      <button
                        key={pole.letter}
                        type="button"
                        onClick={() => onChange(pole.letter)}
                        className={cn(
                          'py-1.5 px-2 rounded-lg text-[11px] font-medium cursor-pointer transition-all flex items-center justify-center gap-1',
                          selected
                            ? 'bg-white text-[#181614] border shadow-2xs'
                            : 'text-[#847D73] hover:text-[#181614]'
                        )}
                        style={selected ? { borderColor: dim.colorHex } : undefined}
                      >
                        <span
                          className="font-mono font-bold"
                          style={{ color: selected ? dim.colorHex : undefined }}
                        >
                          {pole.letter}
                        </span>
                        <span className="truncate">{tr(pole.shortLabel)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 text-xs text-[#56514A]">
            <span>
              {tr(UI_COPY.atlas.showingPrefix)}{' '}
              <strong className="font-mono text-[#181614]">{filteredCodes.length}</strong>{' '}
              {tr(UI_COPY.atlas.showingSuffix)}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E2D4A] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {tr(UI_COPY.atlas.resetFilters)}
              </button>
            )}
          </div>
        </div>

        {/* Archetypes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredCodes.map((code) => {
            const type = SAAT_TYPES[code];
            const fam = FAMILIES[type.family];
            return (
              <Link
                key={code}
                href={`/result/${code}`}
                className="group rounded-2xl bg-white border border-[#E6E0D4] overflow-hidden hover:border-[#1E2D4A]/45 hover:shadow-[0_12px_28px_-14px_rgba(24,22,20,0.14)] transition-all flex flex-col justify-between no-underline"
              >
                <div className="relative bg-[#FAF8F4] border-b border-[#E6E0D4] px-4 pt-11 pb-3 flex items-center justify-center">
                  <span
                    className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: fam.softBgHex,
                      borderColor: fam.borderHex,
                      color: fam.textHex,
                    }}
                  >
                    {tr(fam.name)}
                  </span>
                  <CodeTiles code={code} size="xs" className="absolute top-3 right-3" />
                  <ArchetypePortrait
                    code={code}
                    className="w-40 h-40 object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h2 className="font-editorial text-xl font-semibold text-[#181614] group-hover:text-[#1E2D4A] transition-colors">
                      {tr(type.name)}
                    </h2>

                    <p className="text-xs text-[#56514A] leading-relaxed">
                      {tr(type.tagline)}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {type.strengths.slice(0, 2).map((s, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-[#FAF8F4] border border-[#E6E0D4] text-[#56514A]"
                        >
                          {tr(s)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F3EFE7] flex items-center justify-between text-xs font-medium text-[#1E2D4A]">
                    <span>{tr(UI_COPY.hero.specimenOpen)}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
