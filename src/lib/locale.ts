export const locales = ['en', 'ru'] as const;
export type Locale = (typeof locales)[number];

export function getLocale(locale: string | undefined): Locale {
  return locale === 'ru' ? 'ru' : 'en';
}

export function localePath(locale: Locale): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return locale === 'ru' ? `${base}/ru/` : `${base}/`;
}
