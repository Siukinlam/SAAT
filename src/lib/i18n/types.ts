export type Locale = 'en' | 'zh';

export interface LocalizedText {
  en: string;
  zh: string;
}

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
