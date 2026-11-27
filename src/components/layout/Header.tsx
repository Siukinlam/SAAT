'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLocale } from '@/lib/i18n/LocaleContext';
import { UI_COPY } from '@/lib/i18n/dictionary';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function Header() {
  const { locale, setLocale, tr } = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '/methodology', label: tr(UI_COPY.nav.methodology), active: pathname === '/methodology' },
    { href: '/types', label: tr(UI_COPY.nav.archetypes), active: pathname === '/types' },
    { href: '/test', label: tr(UI_COPY.nav.assessment), active: pathname === '/test' },
  ];

  return (
    <header className="no-print sticky top-0 z-50 bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#E6E0D4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Masthead */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group no-underline"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-8 h-8 rounded-lg bg-[#1E2D4A] text-[#FAF8F4] flex items-center justify-center shadow-xs group-hover:bg-[#142038] transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.6" />
              <polygon points="12,5.5 18.5,12 12,18.5 5.5,12" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-editorial text-xl font-semibold tracking-tight text-[#181614]">
              {tr(UI_COPY.brand.title)}
            </span>
            <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-[0.14em] text-[#847D73]">
              saattype
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium transition-colors no-underline',
                item.active
                  ? 'text-[#181614] underline decoration-[#1E2D4A] decoration-2 underline-offset-8'
                  : 'text-[#56514A] hover:text-[#181614]'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls: Bilingual Switcher + Primary CTA */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center rounded-lg bg-[#F3EFE7] border border-[#E6E0D4] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-all cursor-pointer',
                locale === 'en'
                  ? 'bg-white text-[#181614] shadow-2xs'
                  : 'text-[#847D73] hover:text-[#181614]'
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('zh')}
              aria-pressed={locale === 'zh'}
              className={cn(
                'px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer',
                locale === 'zh'
                  ? 'bg-white text-[#181614] shadow-2xs'
                  : 'text-[#847D73] hover:text-[#181614]'
              )}
            >
              中文
            </button>
          </div>

          <Link href="/test" className="hidden sm:inline-flex no-underline">
            <Button size="sm" variant="primary">
              <span>{tr(UI_COPY.nav.startCta)}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E6E0D4] bg-white text-[#181614] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E6E0D4] bg-[#FAF8F4] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#181614] hover:bg-[#F3EFE7] no-underline"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/test"
            onClick={() => setMobileOpen(false)}
            className="block pt-2 no-underline"
          >
            <Button size="md" className="w-full">
              {tr(UI_COPY.nav.startCta)}
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
