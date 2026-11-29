'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Printer,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY, formatTemplate } from '@/lib/i18n/dictionary';
import { getAdjacentTypes, getShareText } from '@/lib/saat-engine';
import {
  FAMILIES,
  SAAT_TYPES,
  getFamilyFromCode,
  type AcademicTrackRec,
  type CareerHorizon,
  type DimensionScores,
  type LearnerStage,
  type MajorRecommendation,
  type SAATType,
} from '@/lib/types';
import { ArchetypePortrait } from '@/components/brand/ArchetypePortrait';
import { CodeTiles } from '@/components/brand/CodeTiles';
import { RadarChart } from '@/components/result/RadarChart';
import { DimensionBars } from '@/components/result/DimensionBars';
import { FullReport } from '@/components/result/FullReport';
import { ShareCardButton } from '@/components/result/ShareCardButton';
import { Button } from '@/components/ui/Button';

interface ResultPageClientProps {
  type: SAATType;
  scores: DimensionScores;
  stage: LearnerStage;
  isPersonalResult: boolean;
  academicTracks: AcademicTrackRec[];
  majorRecs: MajorRecommendation[];
  careerHorizons: CareerHorizon[];
}

export function ResultPageClient({
  type,
  scores,
  stage,
  isPersonalResult,
  academicTracks,
  majorRecs,
  careerHorizons,
}: ResultPageClientProps) {
  const { locale, tr } = useLocale();
  const [copied, setCopied] = useState(false);

  const family = FAMILIES[getFamilyFromCode(type.code)];
  const adjacentTypes = getAdjacentTypes(type.code);

  const handleShare = async () => {
    const typeName = tr(type.name);
    const shareText = getShareText(type.code, typeName, locale);
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${type.code} · ${typeName}`,
          text: shareText,
          url,
        });
        return;
      } catch {
        // Fall through to clipboard copy if user dismissed native share or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <main className="py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Print-only top colophon */}
        <div className="print-only border-b border-[#E6E0D4] pb-3 mb-4 flex items-center justify-between text-xs font-mono text-[#56514A]">
          <span>SAAT — Student Academic Aptitude Type (saattype.com)</span>
          <span>Archetype {type.code}</span>
        </div>

        {/* Reference vs Personal Banner */}
        {!isPersonalResult && (
          <div className="no-print rounded-2xl bg-[#EEF3F8] border border-[#C8D7E6] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#1E2D4A] font-semibold">
                {tr(UI_COPY.result.referenceBannerTitle)}
              </div>
              <p className="text-xs sm:text-sm text-[#56514A]">
                {formatTemplate(UI_COPY.result.referenceBannerDesc, locale, {
                  code: type.code.replace(/-/g, ''),
                })}
              </p>
            </div>
            <Link href={`/test?stage=${stage}`} className="no-underline shrink-0">
              <Button size="sm" variant="primary">
                <span>{tr(UI_COPY.result.referenceBannerCta)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        )}

        {/* Cover Masthead */}
        <section className="rounded-3xl bg-white border border-[#E6E0D4] p-6 sm:p-10 shadow-[0_12px_30px_-14px_rgba(24,22,20,0.06)] print-flat print-break-avoid">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-[#FAF8F4] border border-[#E6E0D4] overflow-hidden shrink-0 flex items-center justify-center p-1.5">
                <ArchetypePortrait
                  code={type.code}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border"
                    style={{
                      backgroundColor: family.softBgHex,
                      borderColor: family.borderHex,
                      color: family.textHex,
                    }}
                  >
                    {tr(family.name)} · {family.codePair}
                  </span>
                  {isPersonalResult && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#F3EFE7] border border-[#E6E0D4] text-[#56514A]">
                      <Sparkles className="w-3 h-3 text-[#1E2D4A]" />
                      {tr(UI_COPY.result.personalBadge)}
                    </span>
                  )}
                </div>

                <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#181614] tracking-tight">
                  {tr(type.name)}
                </h1>

                <p className="text-base text-[#56514A] max-w-xl leading-relaxed">
                  {tr(type.tagline)}
                </p>

                <CodeTiles code={type.code} size="md" className="pt-1" />
              </div>
            </div>

            {/* Action Toolbar */}
            <div className="no-print flex flex-row md:flex-col flex-wrap gap-2.5 shrink-0">
              <Button variant="primary" size="md" onClick={handleShare}>
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? tr(UI_COPY.result.copiedToast) : tr(UI_COPY.result.shareBtn)}</span>
              </Button>
              <ShareCardButton
                type={type}
                scores={scores}
                isPersonalResult={isPersonalResult}
              />
              <Button variant="outline" size="md" onClick={handlePrintPdf}>
                <Printer className="w-4 h-4" />
                <span>{tr(UI_COPY.result.exportPdfBtn)}</span>
              </Button>
              <Link href={`/test?stage=${stage}`} className="no-underline">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tr(UI_COPY.result.retakeBtn)}</span>
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Psychometric Dashboard: 8-Pole Radar + Bipolar Spectrum Bars */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 print-break-avoid">
          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-7 flex flex-col justify-between gap-4 print-flat">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-semibold text-[#181614]">
                {tr(UI_COPY.result.radarTitle)}
              </h2>
              <p className="text-xs text-[#847D73]">
                {tr(UI_COPY.result.radarSubtitle)}
              </p>
            </div>
            <RadarChart code={type.code} scores={scores} />
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-7 flex flex-col justify-between gap-6 print-flat">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-semibold text-[#181614]">
                {tr(UI_COPY.result.barsTitle)}
              </h2>
              <p className="text-xs text-[#847D73]">
                {tr(UI_COPY.result.barsSubtitle)}
              </p>
            </div>
            <DimensionBars scores={scores} />
          </div>
        </section>

        {/* Complete Free Report */}
        <FullReport
          type={type}
          scores={scores}
          stage={stage}
          academicTracks={academicTracks}
          majorRecs={majorRecs}
          careerHorizons={careerHorizons}
        />

        {/* Adjacent Archetypes Exploration */}
        <section className="no-print rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-semibold text-[#181614]">
                {tr(UI_COPY.result.adjacentTitle)}
              </h2>
              <p className="text-sm text-[#56514A]">
                {tr(UI_COPY.result.adjacentSubtitle)}
              </p>
            </div>
            <Link href="/types" className="no-underline shrink-0">
              <Button variant="outline" size="sm">
                <span>{tr(UI_COPY.result.allTypesBtn)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {adjacentTypes.map((adj) => {
              const adjType = SAAT_TYPES[adj.code];
              return (
                <Link
                  key={adj.code}
                  href={`/result/${adj.code}`}
                  className="group rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-4 hover:bg-white hover:border-[#1E2D4A]/40 transition-all space-y-2.5 no-underline"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded border"
                      style={{
                        backgroundColor: adj.flippedDimension.softBgHex,
                        borderColor: adj.flippedDimension.borderHex,
                        color: adj.flippedDimension.colorHex,
                      }}
                    >
                      {adj.fromLetter} → {adj.toLetter}
                    </span>
                    <span className="text-[11px] font-mono text-[#847D73]">
                      {adj.code.replace(/-/g, '')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#E6E0D4] overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                      <ArchetypePortrait
                        code={adj.code}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-editorial text-base font-semibold text-[#181614] group-hover:text-[#1E2D4A] truncate">
                        {tr(adjType.name)}
                      </div>
                      <div className="text-[11px] text-[#847D73] truncate">
                        {tr(adj.flippedDimension.name)}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Print-only footer colophon */}
        <div className="print-only text-center text-xs text-[#847D73] pt-4 border-t border-[#E6E0D4]">
          SAAT Academic Aptitude Report · saattype.com · Archetype {type.code} ({type.name.en} / {type.name.zh})
        </div>
      </div>
    </main>
  );
}
