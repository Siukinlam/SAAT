'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import { DIMENSIONS } from '@/lib/types';

export function DimensionsSection() {
  const { locale, tr } = useLocale();

  return (
    <section id="dimensions" className="py-16 sm:py-22 px-4 sm:px-6 border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
            {tr(UI_COPY.dimensions.eyebrow)}
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#181614] tracking-tight">
            {tr(UI_COPY.dimensions.title)}
          </h2>
          <p className="text-base text-[#56514A] leading-relaxed">
            {tr(UI_COPY.dimensions.subtitle)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DIMENSIONS.map((dim) => (
            <div
              key={dim.key}
              className="rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-2.5">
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
                    {locale === 'zh' ? '15 题' : '15 items'}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#181614]">
                  {tr(dim.name)}
                </h3>
                <p className="text-sm text-[#56514A] leading-relaxed">
                  {tr(dim.axisDescription)}
                </p>
              </div>

              {/* Dual-pole spectrum comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E6E0D4]">
                {[
                  { pole: dim.left, tag: tr(UI_COPY.dimensions.poleLeftTag) },
                  { pole: dim.right, tag: tr(UI_COPY.dimensions.poleRightTag) },
                ].map(({ pole, tag }) => (
                  <div
                    key={pole.letter}
                    className="rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center border"
                          style={{
                            backgroundColor: dim.softBgHex,
                            borderColor: dim.borderHex,
                            color: dim.colorHex,
                          }}
                        >
                          {pole.letter}
                        </span>
                        <span className="text-sm font-semibold text-[#181614]">
                          {tr(pole.label)}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#847D73]">
                        {tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#56514A] leading-relaxed">
                      {tr(pole.desc)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
