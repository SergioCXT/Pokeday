export type Locale = 'en' | 'es' | 'fr' | 'pt';

export const SUPPORTED_LOCALES: { code: Locale; label: string; nativeName: string; intl: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English', intl: 'en-US' },
  { code: 'es', label: 'ES', nativeName: 'Español', intl: 'es-ES' },
  { code: 'fr', label: 'FR', nativeName: 'Français', intl: 'fr-FR' },
  { code: 'pt', label: 'PT', nativeName: 'Português', intl: 'pt-BR' },
];

const LOCALE_STORAGE_KEY = 'pokeday_locale_v1';

function matchLocaleTag(tag: string | undefined): Locale | null {
  if (!tag) return null;
  const base = tag.toLowerCase().split('-')[0];
  if (base === 'es') return 'es';
  if (base === 'fr') return 'fr';
  if (base === 'pt') return 'pt';
  if (base === 'en') return 'en';
  return null;
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return 'en';
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
  for (const tag of candidates) {
    const matched = matchLocaleTag(tag);
    if (matched) return matched;
  }
  return 'en';
}

export function loadLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'es' || saved === 'fr' || saved === 'pt') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return detectBrowserLocale();
}

export function saveLocale(locale: Locale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }
}

export function getIntlLocale(locale: Locale): string {
  return SUPPORTED_LOCALES.find((l) => l.code === locale)?.intl ?? 'en-US';
}
