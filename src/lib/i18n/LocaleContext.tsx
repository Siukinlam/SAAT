'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';
import type { Locale, LocalizedText } from './types';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  tr: (text: LocalizedText) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const COOKIE_NAME = 'saat_locale';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const localeListeners = new Set<() => void>();
let explicitLocale: Locale | null = null;

function notifyLocaleChange() {
  localeListeners.forEach((listener) => listener());
}

function subscribeLocale(callback: () => void) {
  localeListeners.add(callback);
  window.addEventListener('popstate', callback);
  return () => {
    localeListeners.delete(callback);
    window.removeEventListener('popstate', callback);
  };
}

function readLocaleCookie(): Locale | null {
  if (typeof document === 'undefined') return null;
  const parts = document.cookie ? document.cookie.split('; ') : [];
  for (const part of parts) {
    if (part.startsWith(`${COOKIE_NAME}=`)) {
      const value = part.slice(COOKIE_NAME.length + 1);
      if (value === 'en' || value === 'zh') return value;
    }
  }
  return null;
}

function readQueryLocale(): Locale | null {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('lang');
  return param === 'en' || param === 'zh' ? param : null;
}

function persistLocaleCookie(next: Locale) {
  if (typeof document !== 'undefined') {
    document.cookie = `${COOKIE_NAME}=${next}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  }
}

export function LocaleProvider({
  initialLocale = 'en',
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const getClientSnapshot = useCallback((): Locale => {
    return readQueryLocale() ?? explicitLocale ?? readLocaleCookie() ?? initialLocale;
  }, [initialLocale]);

  const getServerSnapshot = useCallback((): Locale => initialLocale, [initialLocale]);

  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    const queryLang = readQueryLocale();
    if (queryLang && !explicitLocale) {
      document.cookie = `${COOKIE_NAME}=${queryLang}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    explicitLocale = next;
    persistLocaleCookie(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.toString());
      }
    }
    notifyLocaleChange();
  }, []);

  const toggleLocale = useCallback(() => {
    const next: Locale = locale === 'en' ? 'zh' : 'en';
    setLocale(next);
  }, [locale, setLocale]);

  const tr = useCallback((text: LocalizedText) => text[locale], [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale, tr }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside a LocaleProvider');
  }
  return ctx;
}
