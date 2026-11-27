'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';

export function Footer() {
  const { locale, tr } = useLocale();

  return (
    <footer className="no-print border-t border-[#E6E0D4] bg-[#F3EFE7]/70 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-editorial text-xl font-semibold text-[#181614]">
                {tr(UI_COPY.brand.title)}
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#847D73]">
                {tr(UI_COPY.brand.subtitle)}
              </span>
            </div>
            <p className="text-sm text-[#56514A] leading-relaxed max-w-md">
              {tr(UI_COPY.footer.blurb)}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(UI_COPY.footer.exploreTitle)}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/test" className="text-[#181614] hover:text-[#1E2D4A] underline-offset-4 hover:underline">
                  {tr(UI_COPY.nav.startCta)}
                </Link>
              </li>
              <li>
                <Link href="/types" className="text-[#181614] hover:text-[#1E2D4A] underline-offset-4 hover:underline">
                  {tr(UI_COPY.nav.archetypes)}
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="text-[#181614] hover:text-[#1E2D4A] underline-offset-4 hover:underline">
                  {tr(UI_COPY.nav.methodology)}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#847D73]">
              {tr(UI_COPY.footer.notesTitle)}
            </h4>
            <p className="text-xs text-[#56514A] leading-relaxed">
              {tr(UI_COPY.footer.disclaimer)}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E6E0D4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#847D73]">
          <span>{tr(UI_COPY.footer.copyright)}</span>
          <span className="font-mono">
            {locale === 'zh'
              ? '60 道量表 · 4 大维度 · 16 种学格'
              : '60 Items · 4 Axes · 16 Archetypes'}
          </span>
        </div>
      </div>
    </footer>
  );
}
