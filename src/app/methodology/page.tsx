import type { Metadata } from 'next';
import { MethodologyClient } from '@/components/methodology/MethodologyClient';
import { METHODOLOGY_FAQS } from '@/lib/methodology-data';
import { OG_IMAGE, SITE_URL, safeJsonLd } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Psychometric Methodology & FAQ — SAAT',
  description:
    'Learn how SAAT maps academic temperament across four bipolar cognitive axes, scores 60 balanced Likert items, calibrates confidence bands, and maintains transparent non-clinical boundaries.',
  alternates: {
    canonical: '/methodology',
  },
  openGraph: {
    title: 'Psychometric Methodology & FAQ — SAAT',
    description:
      '4-axis bipolar spectrum model, 60-item balanced Likert scoring, confidence-band placement, and 8-question FAQ.',
    type: 'article',
    locale: 'en_US',
    url: `${SITE_URL}/methodology`,
    siteName: 'SAAT',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Psychometric Methodology & FAQ — SAAT',
    description:
      '4-axis bipolar spectrum model, 60-item balanced Likert scoring, confidence-band placement, and 8-question FAQ.',
    images: [OG_IMAGE.url],
  },
};

const METHODOLOGY_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${SITE_URL}/methodology#article`,
      headline:
        'SAAT Psychometric Methodology: Four-Axis Bipolar Model & 60-Item Likert Scoring',
      description:
        'Detailed explanation of the Student Academic Aptitude Type (SAAT) 4-axis bipolar framework, 60-item balanced Likert scoring, confidence-band placement, and non-clinical scope.',
      url: `${SITE_URL}/methodology`,
      mainEntityOfPage: `${SITE_URL}/methodology`,
      inLanguage: ['en', 'zh-CN'],
      author: {
        '@type': 'Organization',
        name: 'SAAT',
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'SAAT',
        url: SITE_URL,
      },
      image: `${SITE_URL}${OG_IMAGE.url}`,
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/methodology#faq`,
      url: `${SITE_URL}/methodology`,
      mainEntity: METHODOLOGY_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q.en,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a.en,
        },
      })),
    },
  ],
};

export default function MethodologyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(METHODOLOGY_JSON_LD) }}
      />
      <MethodologyClient />
    </>
  );
}
