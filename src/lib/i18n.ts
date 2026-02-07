export const locales = ['ru', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'ru' ? 'en' : 'ru';
}

export function replaceLocaleInPath(pathname: string, nextLocale: Locale): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${nextLocale}`;

  if (isLocale(parts[0]!)) {
    parts[0] = nextLocale;
  } else {
    parts.unshift(nextLocale);
  }

  return `/${parts.join('/')}`;
}
