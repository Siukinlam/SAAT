import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import {
  SAAT_TYPES,
  normalizeStage,
  type SAATCode,
  type DimensionScores,
} from '@/lib/types';
import { clampScore, getRepresentativeScores } from '@/lib/saat-engine';
import {
  getAcademicTracks,
  getCareerHorizons,
  getMajorRecommendations,
} from '@/lib/recommendations';
import { OG_IMAGE, SITE_URL, safeJsonLd } from '@/lib/seo';
import { ResultPageClient } from './ResultPageClient';

interface ResultPageProps {
  params: Promise<{ type: string }>;
  searchParams: Promise<{
    stage?: string;
    d1?: string;
    d2?: string;
    d3?: string;
    d4?: string;
    lang?: string;
  }>;
}

function normalizeArchetypeCode(raw: string): SAATCode | null {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  const cleaned = decoded.replace(/[-\s]+/g, '').toUpperCase();
  if (!/^[SD][RC][TP][IE]$/.test(cleaned)) return null;
  const formatted = `${cleaned[0]}-${cleaned[1]}-${cleaned[2]}-${cleaned[3]}` as SAATCode;
  return formatted in SAAT_TYPES ? formatted : null;
}

export function generateStaticParams() {
  return Object.keys(SAAT_TYPES).map((code) => ({ type: code }));
}

export async function generateMetadata({
  params,
}: ResultPageProps): Promise<Metadata> {
  const { type } = await params;
  const canonical = normalizeArchetypeCode(type);
  const saatType = canonical ? SAAT_TYPES[canonical] : undefined;
  if (!saatType || !canonical) return { title: 'Unknown Archetype — SAAT' };

  const displayCode = canonical.replace(/-/g, '');
  const title = `${displayCode} ${saatType.name.en} (${saatType.name.zh}) — SAAT Academic Archetype`;
  const description = `${saatType.tagline.en} Explore the complete psychometric profile, study playbook, majors, and career horizons for ${displayCode}.`;
  const canonicalPath = `/result/${canonical}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${displayCode} · ${saatType.name.en} — SAAT Academic Archetype`,
      description: saatType.tagline.en,
      type: 'profile',
      locale: 'en_US',
      url: `${SITE_URL}${canonicalPath}`,
      siteName: 'SAAT',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${displayCode} · ${saatType.name.en} — SAAT Academic Archetype`,
      description: saatType.tagline.en,
      images: [OG_IMAGE.url],
    },
  };
}

function parseOptionalScore(raw?: string): number | null {
  if (!raw) return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0 || n > 1) return null;
  return clampScore(n);
}

export default async function ResultPage({
  params,
  searchParams,
}: ResultPageProps) {
  const { type } = await params;
  const canonical = normalizeArchetypeCode(type);
  if (!canonical) notFound();

  const sp = await searchParams;

  if (type !== canonical) {
    const qsParams = new URLSearchParams();
    for (const key of ['stage', 'd1', 'd2', 'd3', 'd4', 'lang'] as const) {
      const value = sp[key];
      if (typeof value === 'string' && value.length > 0) {
        qsParams.set(key, value);
      }
    }
    const qs = qsParams.toString();
    permanentRedirect(`/result/${canonical}${qs ? `?${qs}` : ''}`);
  }

  const saatType = SAAT_TYPES[canonical];

  const p1 = parseOptionalScore(sp.d1);
  const p2 = parseOptionalScore(sp.d2);
  const p3 = parseOptionalScore(sp.d3);
  const p4 = parseOptionalScore(sp.d4);

  const isPersonalResult =
    p1 !== null && p2 !== null && p3 !== null && p4 !== null;

  const scores: DimensionScores = isPersonalResult
    ? { d1: p1, d2: p2, d3: p3, d4: p4 }
    : getRepresentativeScores(saatType.code);

  const stage = normalizeStage(sp.stage);
  const academicTracks = getAcademicTracks(saatType.code);
  const majorRecs = getMajorRecommendations(saatType.code);
  const careerHorizons = getCareerHorizons(saatType.code);

  const displayCode = saatType.code.replace(/-/g, '');
  const resultUrl = `${SITE_URL}/result/${saatType.code}`;

  const resultJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${resultUrl}#profile`,
        url: resultUrl,
        name: `${displayCode} · ${saatType.name.en} (${saatType.name.zh})`,
        description: saatType.portrait.en,
        inLanguage: ['en', 'zh-CN'],
        mainEntity: {
          '@type': 'DefinedTerm',
          name: `${displayCode} — ${saatType.name.en}`,
          alternateName: saatType.name.zh,
          termCode: saatType.code,
          description: saatType.tagline.en,
          inDefinedTermSet: `${SITE_URL}/types`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '16 Academic Archetypes',
            item: `${SITE_URL}/types`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${displayCode} · ${saatType.name.en}`,
            item: resultUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(resultJsonLd) }}
      />
      <ResultPageClient
        type={saatType}
        scores={scores}
        stage={stage}
        isPersonalResult={isPersonalResult}
        academicTracks={academicTracks}
        majorRecs={majorRecs}
        careerHorizons={careerHorizons}
      />
    </>
  );
}
