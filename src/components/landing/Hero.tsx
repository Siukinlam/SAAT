'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import {
  DIMENSIONS,
  FAMILIES,
  SAAT_TYPES,
  getFamilyFromCode,
  type Dim1,
  type Dim2,
  type Dim3,
  type Dim4,
  type SAATCode,
} from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { ArchetypePortrait } from '@/components/brand/ArchetypePortrait';
import { CodeTiles } from '@/components/brand/CodeTiles';
import { cn } from '@/lib/utils';

export function Hero() {
  const { tr } = useLocale();
  const [d1, setD1] = useState<Dim1>('S');
  const [d2, setD2] = useState<Dim2>('R');
  const [d3, setD3] = useState<Dim3>('T');
  const [d4, setD4] = useState<Dim4>('I');

  const activeCode = `${d1}-${d2}-${d3}-${d4}` as SAATCode;
  const activeType = SAAT_TYPES[activeCode];
  const family = FAMILIES[getFamilyFromCode(activeCode)];

  const poleSelectors: {
    dim: (typeof DIMENSIONS)[number];
    value: string;
    onSelect: (val: string) => void;
  }[] = [
    { dim: DIMENSIONS[0], value: d1, onSelect: (v) => setD1(v as Dim1) },
    { dim: DIMENSIONS[1], value: d2, onSelect: (v) => setD2(v as Dim2) },
    { dim: DIMENSIONS[2], value: d3, onSelect: (v) => setD3(v as Dim3) },
    { dim: DIMENSIONS[3], value: d4, onSelect: (v) => setD4(v as Dim4) },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EFE7] border border-[#E6E0D4] text-[11px] font-mono uppercase tracking-[0.12em] text-[#56514A]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E2D4A]" />
              <span>{tr(UI_COPY.hero.eyebrow)}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#181614] leading-[1.1] tracking-tight">
              {tr(UI_COPY.hero.headlinePrefix)}{' '}
              <span className="italic text-[#1E2D4A] font-medium">
                {tr(UI_COPY.hero.headlineHighlight)}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#56514A] leading-relaxed max-w-xl">
              {tr(UI_COPY.hero.subheadline)}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link href="/test" className="no-underline">
                <Button size="lg" variant="primary" className="w-full sm:w-auto">
                  <span>{tr(UI_COPY.hero.primaryCta)}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/types" className="no-underline">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  {tr(UI_COPY.hero.secondaryCta)}
                </Button>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#56514A]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" />
                {tr(UI_COPY.hero.metaFact1)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#26547C]" />
                {tr(UI_COPY.hero.metaFact2)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A66E1E]" />
                {tr(UI_COPY.hero.metaFact3)}
              </span>
            </div>
          </div>

          {/* Interactive Specimen Right Column */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#E6E0D4] shadow-[0_12px_32px_-12px_rgba(24,22,20,0.08)] overflow-hidden">
              {/* Top Specimen Plate Header */}
              <div className="px-6 py-4 bg-[#F3EFE7]/70 border-b border-[#E6E0D4] flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#56514A] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#1E2D4A]" />
                  {tr(UI_COPY.hero.specimenLabel)}
                </span>
                <span className="text-xs font-mono font-semibold text-[#181614]">
                  {activeCode.replace(/-/g, ' · ')}
                </span>
              </div>

              <div className="p-6 space-y-6">
                {/* Live Archetype Preview */}
                <div className="flex items-start gap-4">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#FAF8F4] border border-[#E6E0D4] overflow-hidden shrink-0 flex items-center justify-center p-1">
                    <ArchetypePortrait
                      code={activeCode}
                      priority
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border"
                        style={{
                          backgroundColor: family.softBgHex,
                          borderColor: family.borderHex,
                          color: family.textHex,
                        }}
                      >
                        {tr(family.name)}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl font-semibold text-[#181614] leading-tight">
                      {tr(activeType.name)}
                    </h2>
                    <CodeTiles code={activeCode} size="xs" />
                  </div>
                </div>

                <p className="text-sm text-[#56514A] leading-relaxed min-h-[3.25rem]">
                  {tr(activeType.tagline)}
                </p>

                {/* 4-Pole Interactive Flipper */}
                <div className="space-y-2.5 pt-2 border-t border-[#E6E0D4]">
                  <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#847D73]">
                    {tr(UI_COPY.hero.specimenHint)}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {poleSelectors.map(({ dim, value, onSelect }) => (
                      <div
                        key={dim.key}
                        className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-1.5"
                      >
                        <div className="px-1.5 pb-1 text-[10px] font-mono uppercase tracking-wider text-[#847D73]">
                          {tr(dim.shortName)}
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {[dim.left, dim.right].map((pole) => {
                            const selected = value === pole.letter;
                            return (
                              <button
                                key={pole.letter}
                                type="button"
                                onClick={() => onSelect(pole.letter)}
                                className={cn(
                                  'px-2 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-1',
                                  selected
                                    ? 'bg-white text-[#181614] shadow-2xs border border-[#D5CCB9]'
                                    : 'text-[#847D73] hover:text-[#181614]'
                                )}
                              >
                                <span
                                  className="font-mono font-bold"
                                  style={{ color: selected ? dim.colorHex : undefined }}
                                >
                                  {pole.letter}
                                </span>
                                <span className="truncate text-[11px]">
                                  {tr(pole.shortLabel)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href={`/result/${activeCode}`} className="block no-underline">
                  <Button variant="secondary" size="md" className="w-full justify-between">
                    <span>
                      {tr(UI_COPY.hero.specimenOpen)} ({activeCode.replace(/-/g, '')})
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
