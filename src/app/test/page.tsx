import { Suspense } from 'react';
import type { Metadata } from 'next';
import { TestClient } from '@/components/test/TestClient';
import { OG_IMAGE, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: '60-Item Academic Aptitude Assessment — SAAT',
  description:
    'Take the 60-statement SAAT psychometric inventory in 5–6 minutes to discover your 4-letter academic archetype, eight-pole radar signature, study playbook, and major & career alignment free.',
  alternates: {
    canonical: '/test',
  },
  openGraph: {
    title: 'Take the 60-Item SAAT Academic Aptitude Assessment',
    description:
      'Rate 60 balanced Likert statements across Pace, Thinking, Knowledge, and Drive (~5–6 minutes) and unlock your complete profile free.',
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/test`,
    siteName: 'SAAT',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Take the 60-Item SAAT Academic Aptitude Assessment',
    description:
      'Rate 60 balanced Likert statements across Pace, Thinking, Knowledge, and Drive (~5–6 minutes) and unlock your complete profile free.',
    images: [OG_IMAGE.url],
  },
};

export default function TestPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="text-sm font-mono text-[#847D73]">Loading SAAT inventory…</div>
        </div>
      }
    >
      <TestClient />
    </Suspense>
  );
}
