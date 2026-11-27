'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  Info,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { DIMENSIONS, FAMILIES } from '@/lib/types';
import {
  CONFIDENCE_BANDS,
  METHODOLOGY_COPY,
  METHODOLOGY_FAQS,
} from '@/lib/methodology-data';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function MethodologyClient() {
  const { locale, tr } = useLocale();
  const [openFaqId, setOpenFaqId] = useState<string | null>(METHODOLOGY_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Masthead */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E6E0D4] pb-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(METHODOLOGY_COPY.eyebrow)}
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#181614] tracking-tight leading-[1.12]">
              {tr(METHODOLOGY_COPY.title)}
            </h1>
            <p className="text-base text-[#56514A] leading-relaxed">
              {tr(METHODOLOGY_COPY.subtitle)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link href="/test" className="no-underline">
              <Button size="md" variant="primary">
                <span>{tr(METHODOLOGY_COPY.ctaStart)}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/types" className="no-underline">
              <Button size="md" variant="outline">
                {tr(METHODOLOGY_COPY.ctaAtlas)}
              </Button>
            </Link>
          </div>
        </header>

        {/* Section 1: 4-Axis Psychometric Architecture */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              <Compass className="w-3.5 h-3.5 text-[#1E2D4A]" />
              <span>{tr(METHODOLOGY_COPY.sections.architecture.eyebrow)}</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
              {tr(METHODOLOGY_COPY.sections.architecture.title)}
            </h2>
            <p className="text-sm sm:text-base text-[#56514A] leading-relaxed">
              {tr(METHODOLOGY_COPY.sections.architecture.lead)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DIMENSIONS.map((dim) => (
              <div
                key={dim.key}
                className="rounded-2xl bg-white border border-[#E6E0D4] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md border"
                    style={{
                      backgroundColor: dim.softBgHex,
                      borderColor: dim.borderHex,
                      color: dim.colorHex,
                    }}
                  >
                    {locale === 'zh'
                      ? `第 ${dim.index} 维 · ${dim.left.letter} ↔ ${dim.right.letter}`
                      : `Axis 0${dim.index} · ${dim.left.letter} ↔ ${dim.right.letter}`}
                  </span>
                  <span className="text-xs font-mono text-[#847D73]">
                    {tr(METHODOLOGY_COPY.sections.architecture.axisCount)}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#181614]">
                    {tr(dim.name)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#56514A] leading-relaxed mt-1">
                    {tr(dim.axisDescription)}
                  </p>
                </div>

                {/* Spectrum scale preview */}
                <div className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-3.5 space-y-2.5">
                  <div className="relative h-2 rounded-full bg-[#EAE4D8] overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#847D73]"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-y-0 left-[22%] right-[22%] rounded-full opacity-35"
                      style={{ backgroundColor: dim.colorHex }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-[#181614] flex items-center gap-1.5">
                        <span
                          className="font-mono font-bold"
                          style={{ color: dim.colorHex }}
                        >
                          {dim.left.letter}
                        </span>
                        <span>{tr(dim.left.label)}</span>
                      </div>
                      <p className="text-[11px] text-[#56514A] mt-0.5 leading-snug">
                        {tr(dim.left.desc)}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-[#181614] inline-flex items-center gap-1.5 justify-end">
                        <span>{tr(dim.right.label)}</span>
                        <span
                          className="font-mono font-bold"
                          style={{ color: dim.colorHex }}
                        >
                          {dim.right.letter}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#56514A] mt-0.5 leading-snug">
                        {tr(dim.right.desc)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Four Families Matrix */}
          <div className="rounded-2xl bg-[#F3EFE7]/70 border border-[#E6E0D4] p-5 sm:p-6">
            <div className="text-xs font-mono uppercase tracking-[0.12em] text-[#847D73] mb-3.5">
              {locale === 'zh'
                ? '四大学格家族（由思维通道 R/C × 知识偏好 T/P 交叉划分）'
                : 'Four Intellectual Families (Thinking R/C × Knowledge T/P)'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {Object.values(FAMILIES).map((fam) => (
                <div
                  key={fam.id}
                  className="rounded-xl bg-white border border-[#E6E0D4] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: fam.textHex }}
                    >
                      {tr(fam.name)}
                    </span>
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: fam.softBgHex,
                        borderColor: fam.borderHex,
                        color: fam.textHex,
                      }}
                    >
                      {fam.codePair}
                    </span>
                  </div>
                  <p className="text-xs text-[#56514A] leading-relaxed">
                    {tr(fam.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: 60-Item Balanced Likert Scoring & Confidence Bands */}
        <section className="rounded-3xl bg-white border border-[#E6E0D4] p-6 sm:p-8 space-y-7">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              <Scale className="w-3.5 h-3.5 text-[#1E2D4A]" />
              <span>{tr(METHODOLOGY_COPY.sections.scoring.eyebrow)}</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
              {tr(METHODOLOGY_COPY.sections.scoring.title)}
            </h2>
            <p className="text-sm sm:text-base text-[#56514A] leading-relaxed">
              {tr(METHODOLOGY_COPY.sections.scoring.lead)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {METHODOLOGY_COPY.sections.scoring.steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#FAF8F4] border border-[#E6E0D4] p-5 space-y-3"
              >
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#EEF3F8] border border-[#C8D7E6] font-mono text-xs font-semibold text-[#1E2D4A]">
                  {locale === 'zh' ? `步骤 ${item.step}` : `Step ${item.step}`}
                </span>
                <h3 className="font-editorial text-lg font-semibold text-[#181614]">
                  {tr(item.title)}
                </h3>
                <div className="rounded-lg bg-white border border-[#E6E0D4] px-3 py-2 font-mono text-[11px] text-[#1E2D4A] overflow-x-auto">
                  {item.formula}
                </div>
                <p className="text-xs sm:text-sm text-[#56514A] leading-relaxed">
                  {tr(item.detail)}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#F3EFE7] space-y-4">
            <h3 className="font-editorial text-xl font-semibold text-[#181614]">
              {tr(METHODOLOGY_COPY.sections.scoring.bandsTitle)}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CONFIDENCE_BANDS.map((band) => (
                <div
                  key={band.id}
                  className="rounded-2xl border p-5 space-y-2.5"
                  style={{
                    backgroundColor: band.softBgHex,
                    borderColor: band.borderHex,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className="text-xs font-mono font-semibold"
                      style={{ color: band.accentHex }}
                    >
                      {tr(band.rangeLabel)}
                    </span>
                    <span className="text-[11px] font-mono text-[#56514A] bg-white/80 px-2 py-0.5 rounded border border-[#E6E0D4]">
                      {band.deltaLabel}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#181614]">
                    {tr(band.title)}
                  </div>
                  <p className="text-xs text-[#56514A] leading-relaxed">
                    {tr(band.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Non-Clinical / Non-Diagnostic Scope Disclaimer */}
        <section className="rounded-3xl bg-[#FBF4E8] border border-[#E9D5B0] p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#7C5012]">
              <ShieldAlert className="w-4 h-4" />
              <span>{tr(METHODOLOGY_COPY.sections.disclaimer.eyebrow)}</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
              {tr(METHODOLOGY_COPY.sections.disclaimer.title)}
            </h2>
            <p className="text-sm sm:text-base text-[#5C3D0E] leading-relaxed">
              {tr(METHODOLOGY_COPY.sections.disclaimer.body)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/90 border border-[#E6E0D4] p-5 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1E4B37] font-semibold">
                {tr(METHODOLOGY_COPY.sections.disclaimer.isPointsTitle)}
              </div>
              <ul className="space-y-2">
                {METHODOLOGY_COPY.sections.disclaimer.isPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#181614]">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] mt-0.5 shrink-0" />
                    <span>{tr(point)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white/90 border border-[#E6E0D4] p-5 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#8B3D24] font-semibold">
                {tr(METHODOLOGY_COPY.sections.disclaimer.notPointsTitle)}
              </div>
              <ul className="space-y-2">
                {METHODOLOGY_COPY.sections.disclaimer.notPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#181614]">
                    <Info className="w-4 h-4 text-[#B85636] mt-0.5 shrink-0" />
                    <span>{tr(point)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4: Interactive 8-Item Bilingual FAQ Accordion */}
        <section className="space-y-5">
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(METHODOLOGY_COPY.sections.faq.eyebrow)}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#181614]">
              {tr(METHODOLOGY_COPY.sections.faq.title)}
            </h2>
          </div>

          <div className="space-y-3">
            {METHODOLOGY_FAQS.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    'rounded-2xl border bg-white transition-colors',
                    isOpen ? 'border-[#1E2D4A]/40' : 'border-[#E6E0D4]'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleFaq(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-[#847D73] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-editorial text-lg font-semibold text-[#181614]">
                        {tr(item.q)}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 text-[#56514A] shrink-0 transition-transform duration-200',
                        isOpen && 'rotate-180 text-[#1E2D4A]'
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-5 sm:px-6 pb-5 pt-0 pl-12 sm:pl-14 text-sm text-[#56514A] leading-relaxed border-t border-[#F3EFE7]"
                    >
                      <p className="pt-3.5">{tr(item.a)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
