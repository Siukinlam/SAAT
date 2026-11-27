'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import { Button } from '@/components/ui/Button';

export function ClosingCta() {
  const { tr } = useLocale();

  return (
    <section className="px-4 sm:px-6 pb-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#1E2D4A] text-[#FAF8F4] px-6 py-12 sm:px-12 sm:py-16 relative overflow-hidden">
        {/* Subtle editorial geometric watermark */}
        <svg
          className="absolute right-6 bottom-0 w-56 h-56 text-white/[0.05] pointer-events-none"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="60,12 108,60 60,108 12,60" stroke="currentColor" strokeWidth="1.5" />
          <rect x="34" y="34" width="52" height="52" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#C8D7E6]">
              {tr(UI_COPY.closingCta.eyebrow)}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
              {tr(UI_COPY.closingCta.title)}
            </h2>
            <p className="text-sm sm:text-base text-[#D8E1EC]">
              {tr(UI_COPY.closingCta.subtitle)}
            </p>
          </div>

          <Link href="/test" className="no-underline shrink-0">
            <Button size="lg" variant="paper">
              <span>{tr(UI_COPY.closingCta.button)}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
