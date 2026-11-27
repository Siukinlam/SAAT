import type { Metadata } from 'next';
import { TypesAtlasClient } from '@/components/types/TypesAtlasClient';
import { OG_IMAGE, SITE_URL, safeJsonLd } from '@/lib/seo';
import { SAAT_CODE_LIST, SAAT_TYPES } from '@/lib/types';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'All 16 Academic Archetypes — SAAT Atlas',
  description:
    'Explore and filter all 16 SAAT Academic Archetypes across four cognitive axes: Learning Pace (S/D), Thinking (R/C), Knowledge (T/P), and Drive (I/E).',
  alternates: {
    canonical: '/types',
  },
  openGraph: {
    title: 'All 16 Academic Archetypes — SAAT Atlas',
    description:
      'Compare all 16 SAAT Academic Archetypes across four intellectual families: Analysts, Builders, Thinkers, and Creators.',
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/types`,
    siteName: 'SAAT',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 16 Academic Archetypes — SAAT Atlas',
    description:
      'Compare all 16 SAAT Academic Archetypes across four intellectual families: Analysts, Builders, Thinkers, and Creators.',
    images: [OG_IMAGE.url],
  },
};

const TYPES_ITEM_LIST_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'All 16 SAAT Academic Archetypes',
  description:
    'Complete taxonomy of 16 Student Academic Aptitude Type archetypes defined across Pace (S/D), Cognitive Channel (R/C), Knowledge Orientation (T/P), and Motivation Source (I/E).',
  url: `${SITE_URL}/types`,
  numberOfItems: SAAT_CODE_LIST.length,
  itemListElement: SAAT_CODE_LIST.map((code, index) => {
    const archetype = SAAT_TYPES[code];
    return {
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/result/${code}`,
      name: `${code.replace(/-/g, '')} · ${archetype.name.en} (${archetype.name.zh})`,
      description: archetype.tagline.en,
    };
  }),
};

export default function TypesAtlasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(TYPES_ITEM_LIST_JSON_LD) }}
      />
      <TypesAtlasClient />
    </>
  );
}
