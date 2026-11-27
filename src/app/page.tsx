import type { Metadata } from 'next';
import { Hero } from '@/components/landing/Hero';
import { DimensionsSection } from '@/components/landing/DimensionsSection';
import { TypeShowcase } from '@/components/landing/TypeShowcase';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { ClosingCta } from '@/components/landing/ClosingCta';
import { OG_IMAGE, SITE_URL, safeJsonLd } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = {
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

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'SAAT — Student Academic Aptitude Type',
      alternateName: 'SAAT 学格测评',
      url: SITE_URL,
      inLanguage: ['en', 'zh-CN'],
      description:
        'A four-dimensional academic temperament assessment measuring Learning Pace, Cognitive Channel, Knowledge Orientation, and Motivation Source across 16 archetypes.',
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'SAAT 60-Item Academic Aptitude Assessment',
      url: `${SITE_URL}/test`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      inLanguage: ['en', 'zh-CN'],
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'Complete 60 balanced 5-point Likert statements in 5–6 minutes to uncover your 4-letter SAAT archetype, 8-pole radar signature, study playbook, and major & career alignment.',
    },
  ],
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(HOME_JSON_LD) }}
      />
      <Hero />
      <DimensionsSection />
      <TypeShowcase />
      <HowItWorks />
      <ClosingCta />
    </main>
  );
}
