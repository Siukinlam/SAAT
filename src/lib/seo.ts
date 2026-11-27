export const SITE_URL = 'https://saattype.com';

export const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'SAAT — Student Academic Aptitude Type | 16 Academic Archetypes',
};

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
