'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import {
  FAMILIES,
  SAAT_CODE_LIST,
  SAAT_TYPES,
  type ArchetypeFamily,
} from '@/lib/types';
import { ArchetypePortrait } from '@/components/brand/ArchetypePortrait';
import { CodeTiles } from '@/components/brand/CodeTiles';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type FamilyFilter = 'all' | ArchetypeFamily;

export function TypeShowcase() {
  const { tr } = useLocale();
  const [filter, setFilter] = useState<FamilyFilter>('all');

  const familyList = Object.values(FAMILIES);
  const visibleCodes = SAAT_CODE_LIST.filter((code) =>
    filter === 'all' ? true : SAAT_TYPES[code].family === filter
  );

  return (
    <section id="types" className="py-16 sm:py-22 px-4 sm:px-6 bg-[#F3EFE7]/55 border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(UI_COPY.showcase.eyebrow)}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#181614] tracking-tight">
              {tr(UI_COPY.showcase.title)}
            </h2>
            <p className="text-base text-[#56514A] leading-relaxed">
              {tr(UI_COPY.showcase.subtitle)}
            </p>
          </div>

          <Link href="/types" className="no-underline shrink-0">
            <Button variant="outline" size="md">
              <span>{tr(UI_COPY.showcase.exploreAtlasBtn)}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Family Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={cn(
              'px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer',
              filter === 'all'
                ? 'bg-[#1E2D4A] text-[#FAF8F4] border-[#1E2D4A]'
                : 'bg-white text-[#56514A] border-[#E6E0D4] hover:border-[#D5CCB9] hover:text-[#181614]'
            )}
          >
            {tr(UI_COPY.showcase.allFilter)}
          </button>
          {familyList.map((fam) => {
            const active = filter === fam.id;
            return (
              <button
                key={fam.id}
                type="button"
                onClick={() => setFilter(fam.id)}
                className={cn(
                  'px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer inline-flex items-center gap-2',
                  active
                    ? 'bg-white text-[#181614] shadow-xs'
                    : 'bg-white/70 text-[#56514A] border-[#E6E0D4] hover:bg-white hover:text-[#181614]'
                )}
                style={
                  active
                    ? { borderColor: fam.accentHex, backgroundColor: fam.softBgHex, color: fam.textHex }
                    : undefined
                }
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: fam.accentHex }}
                />
                <span>{tr(fam.name)}</span>
                <span className="font-mono text-[10px] opacity-70">{fam.codePair}</span>
              </button>
            );
          })}
        </div>

        {/* 16 Archetype Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleCodes.map((code) => {
            const type = SAAT_TYPES[code];
            const fam = FAMILIES[type.family];
            return (
              <Link
                key={code}
                href={`/result/${code}`}
                className="group rounded-2xl bg-white border border-[#E6E0D4] overflow-hidden hover:border-[#1E2D4A]/45 hover:shadow-[0_10px_24px_-12px_rgba(24,22,20,0.12)] transition-all flex flex-col justify-between no-underline"
              >
                <div className="relative bg-[#FAF8F4] border-b border-[#E6E0D4] px-4 pt-10 pb-2.5 flex items-center justify-center">
                  <CodeTiles code={code} size="xs" className="absolute top-3 right-3" />
                  <ArchetypePortrait
                    code={code}
                    className="w-36 h-36 object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div>
                      <div
                        className="text-[11px] font-medium mb-1"
                        style={{ color: fam.textHex }}
                      >
                        {tr(fam.name)}
                      </div>
                      <h3 className="font-editorial text-xl font-semibold text-[#181614] group-hover:text-[#1E2D4A] transition-colors">
                        {tr(type.name)}
                      </h3>
                    </div>
                    <p className="text-xs text-[#56514A] leading-relaxed line-clamp-3">
                      {tr(type.tagline)}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#F3EFE7] flex items-center justify-between text-xs font-medium text-[#847D73] group-hover:text-[#1E2D4A]">
                    <span className="font-mono">{code.replace(/-/g, '')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
