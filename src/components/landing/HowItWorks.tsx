'use client';

import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';

export function HowItWorks() {
  const { locale, tr } = useLocale();

  return (
    <section id="about" className="py-16 sm:py-22 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
            {tr(UI_COPY.howItWorks.eyebrow)}
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#181614] tracking-tight">
            {tr(UI_COPY.howItWorks.title)}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {UI_COPY.howItWorks.steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl bg-white border border-[#E6E0D4] p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#1E2D4A] bg-[#EEF3F8] border border-[#C8D7E6] px-2.5 py-1 rounded-md">
                  {locale === 'zh' ? `第 ${step.num} 步` : `Step ${step.num}`}
                </span>
              </div>
              <h3 className="font-editorial text-xl font-semibold text-[#181614]">
                {tr(step.title)}
              </h3>
              <p className="text-sm text-[#56514A] leading-relaxed">
                {tr(step.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
