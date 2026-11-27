'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY, formatTemplate } from '@/lib/i18n/dictionary';
import { DIMENSIONS, LIKERT_OPTIONS, type LikertValue } from '@/lib/types';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  statement: string;
  dimension: 1 | 2 | 3 | 4;
  selectedValue?: LikertValue;
  isTransitioning?: boolean;
  onAnswer: (value: LikertValue) => void;
  onBack?: () => void;
  onNext?: () => void;
  canGoBack?: boolean;
  canGoForward?: boolean;
}

const OPTION_STYLES: Record<
  LikertValue,
  {
    dotSize: string;
    ringHex: string;
    activeBg: string;
    activeBorder: string;
    activeText: string;
  }
> = {
  1: {
    dotSize: 'w-7 h-7',
    ringHex: '#B85636',
    activeBg: '#FAF0EC',
    activeBorder: '#B85636',
    activeText: '#8B3D24',
  },
  2: {
    dotSize: 'w-5 h-5',
    ringHex: '#C97B63',
    activeBg: '#FCF5F2',
    activeBorder: '#C97B63',
    activeText: '#8B3D24',
  },
  3: {
    dotSize: 'w-4 h-4',
    ringHex: '#847D73',
    activeBg: '#F3EFE7',
    activeBorder: '#847D73',
    activeText: '#56514A',
  },
  4: {
    dotSize: 'w-5 h-5',
    ringHex: '#4F8A6E',
    activeBg: '#F1F8F4',
    activeBorder: '#4F8A6E',
    activeText: '#1E4B37',
  },
  5: {
    dotSize: 'w-7 h-7',
    ringHex: '#2D6A4F',
    activeBg: '#EDF5F0',
    activeBorder: '#2D6A4F',
    activeText: '#1E4B37',
  },
};

export function QuestionCard({
  questionNumber,
  totalQuestions,
  statement,
  dimension,
  selectedValue,
  isTransitioning = false,
  onAnswer,
  onBack,
  onNext,
  canGoBack = false,
  canGoForward = false,
}: QuestionCardProps) {
  const { locale, tr } = useLocale();
  const dimInfo = DIMENSIONS[dimension - 1];

  const remaining = Math.max(0, totalQuestions - questionNumber + 1);
  const minutesLeft = Math.max(1, Math.ceil((remaining / totalQuestions) * 6));
  const quarter = Math.min(4, Math.ceil((questionNumber / totalQuestions) * 4));
  const itemsPerQuarter = totalQuestions / 4;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress & Section Header */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border"
              style={{
                backgroundColor: dimInfo.softBgHex,
                borderColor: dimInfo.borderHex,
                color: dimInfo.colorHex,
              }}
            >
              <span>{dimInfo.left.letter}/{dimInfo.right.letter}</span>
              <span>·</span>
              <span>{tr(dimInfo.name)}</span>
            </span>
            <span className="hidden sm:inline text-xs text-[#847D73]">
              {formatTemplate(UI_COPY.test.quarterLabel, locale, { n: quarter })}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#56514A] tabular-nums">
            <span>{formatTemplate(UI_COPY.test.minutesLeft, locale, { min: minutesLeft })}</span>
            <span className="px-2 py-0.5 rounded bg-[#F3EFE7] border border-[#E6E0D4] font-semibold text-[#181614]">
              {String(questionNumber).padStart(2, '0')} / {totalQuestions}
            </span>
          </div>
        </div>

        {/* 4-Quarter Segmented Progress Bar */}
        <div className="grid grid-cols-4 gap-1.5" aria-label={`Question ${questionNumber} of ${totalQuestions}`}>
          {[0, 1, 2, 3].map((segIdx) => {
            const segStart = segIdx * itemsPerQuarter;
            const segEnd = (segIdx + 1) * itemsPerQuarter;
            let fillPct = 0;
            if (questionNumber >= segEnd) fillPct = 100;
            else if (questionNumber > segStart) {
              fillPct = ((questionNumber - segStart) / itemsPerQuarter) * 100;
            }
            return (
              <div
                key={segIdx}
                className="h-1.5 rounded-full bg-[#EAE4D8] overflow-hidden"
              >
                <div
                  className="h-full bg-[#1E2D4A] rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${fillPct}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Statement Card */}
      <div
        key={questionNumber}
        className="animate-fade-slide rounded-3xl bg-white border border-[#E6E0D4] shadow-[0_12px_30px_-14px_rgba(24,22,20,0.08)] p-6 sm:p-10 space-y-8"
      >
        <div className="min-h-[6.5rem] sm:min-h-[7.5rem] flex items-center justify-center text-center">
          <p className="font-editorial text-2xl sm:text-[1.85rem] font-medium text-[#181614] leading-[1.35] max-w-xl">
            “{statement}”
          </p>
        </div>

        {/* Desktop 5-Column Spectrum Scale */}
        <div className="hidden sm:grid grid-cols-5 gap-2.5 pt-2">
          {LIKERT_OPTIONS.map((opt) => {
            const val = opt.value;
            const st = OPTION_STYLES[val];
            const isSelected = selectedValue === val;
            return (
              <button
                key={val}
                type="button"
                disabled={isTransitioning}
                onClick={() => onAnswer(val)}
                className={cn(
                  'group relative rounded-2xl border p-3.5 flex flex-col items-center justify-between gap-3 transition-all duration-150 cursor-pointer min-h-[122px]',
                  isSelected
                    ? 'shadow-sm scale-[1.01]'
                    : 'bg-[#FAF8F4]/60 border-[#E6E0D4] hover:bg-white hover:border-[#D5CCB9]'
                )}
                style={
                  isSelected
                    ? {
                        backgroundColor: st.activeBg,
                        borderColor: st.activeBorder,
                      }
                    : undefined
                }
              >
                <span className="text-[10px] font-mono text-[#847D73] px-1.5 py-0.5 rounded bg-white border border-[#E6E0D4]">
                  {val}
                </span>

                <span
                  className={cn(
                    'rounded-full border-2 transition-transform duration-150 group-hover:scale-110',
                    st.dotSize
                  )}
                  style={{
                    borderColor: st.ringHex,
                    backgroundColor: isSelected ? st.ringHex : 'transparent',
                  }}
                />

                <span
                  className="text-xs font-medium text-center leading-snug"
                  style={{ color: isSelected ? st.activeText : '#56514A' }}
                >
                  {tr(opt.label)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Thumb-Friendly Stack */}
        <div className="sm:hidden space-y-2.5">
          {LIKERT_OPTIONS.map((opt) => {
            const val = opt.value;
            const st = OPTION_STYLES[val];
            const isSelected = selectedValue === val;
            return (
              <button
                key={val}
                type="button"
                disabled={isTransitioning}
                onClick={() => onAnswer(val)}
                className={cn(
                  'w-full px-4 py-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer',
                  isSelected
                    ? 'shadow-xs'
                    : 'bg-[#FAF8F4]/70 border-[#E6E0D4] active:bg-white'
                )}
                style={
                  isSelected
                    ? {
                        backgroundColor: st.activeBg,
                        borderColor: st.activeBorder,
                      }
                    : undefined
                }
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-4 h-4 rounded-full border-2 shrink-0"
                    style={{
                      borderColor: st.ringHex,
                      backgroundColor: isSelected ? st.ringHex : 'transparent',
                    }}
                  />
                  <span
                    className="text-sm font-medium"
                    style={{ color: isSelected ? st.activeText : '#181614' }}
                  >
                    {tr(opt.label)}
                  </span>
                </div>
                <span className="text-xs font-mono text-[#847D73]">{val}</span>
              </button>
            );
          })}
        </div>

        {/* Card Navigation Footer */}
        <div className="pt-4 border-t border-[#F3EFE7] flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={!canGoBack || isTransitioning}
            onClick={onBack}
            className={cn(
              'inline-flex items-center gap-1.5 text-xs font-medium transition-colors',
              canGoBack
                ? 'text-[#56514A] hover:text-[#181614] cursor-pointer'
                : 'text-[#D5CCB9] pointer-events-none'
            )}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{tr(UI_COPY.test.backBtn)}</span>
          </button>

          <span className="hidden md:inline text-[11px] text-[#847D73]">
            {tr(UI_COPY.test.keyboardHint)}
          </span>

          {canGoForward && onNext ? (
            <button
              type="button"
              disabled={isTransitioning}
              onClick={onNext}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E2D4A] hover:underline cursor-pointer"
            >
              <span>{tr(UI_COPY.test.nextBtn)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="w-12" />
          )}
        </div>
      </div>
    </div>
  );
}
