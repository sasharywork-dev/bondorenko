export const locales = ['en', 'ru'] as const;
export type Locale = (typeof locales)[number];

export function getLocale(locale: string | undefined): Locale {
  return locale === 'ru' ? 'ru' : 'en';
}

export function localePath(locale: Locale, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}${locale === 'ru' ? '/ru/' : '/'}${path}`;
}

/** Nav hrefs in the copy are '#section' or a path relative to the locale root ('blog/'). */
export function navHref(locale: Locale, href: string): string {
  return href === '#' ? href : localePath(locale, href);
}
