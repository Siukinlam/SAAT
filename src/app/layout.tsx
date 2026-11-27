import type { Metadata } from 'next';
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { LocaleProvider } from '@/lib/i18n/LocaleContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { OG_IMAGE, SITE_URL } from '@/lib/seo';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-code',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SAAT — Student Academic Aptitude Type | 16 Academic Archetypes',
  description:
    'Discover your 4-letter academic archetype in 5–6 minutes. Complete the 60-statement SAAT psychometric assessment for an instant, free report with radar signature, study playbook, and major & career insights.',
  keywords: [
    'SAAT',
    'Student Academic Aptitude Type',
    'learning style test',
    'academic archetype',
    'study temperament',
    'college major alignment',
    '学格测评',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SAAT — Discover How Your Mind Actually Learns',
    description:
      '60 Likert statements, ~5–6 minutes, 4 cognitive axes, 16 academic archetypes—complete dossier unlocked free.',
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'SAAT',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAAT — Discover How Your Mind Actually Learns',
    description:
      '60 Likert statements, ~5–6 minutes, 4 cognitive axes, 16 academic archetypes—complete dossier unlocked free.',
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF8F4] text-[#181614] selection:bg-[#1E2D4A]/15 selection:text-[#181614]">
        <LocaleProvider initialLocale="en">
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
