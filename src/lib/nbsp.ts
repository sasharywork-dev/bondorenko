import type { Locale } from './locale';

const shortWords = /(?<![→↓] )\b(a|an|the|to|of|in|on|at|by|for|from|with|as|and|or|but|is|it|we|our|your|up|no) (?![\n→↓])/gi;
const russianShortWords = /(?<![\p{L}\p{N}-])((?!км )[а-яё]{1,2}) (?=[«\p{L}\p{N}$])/giu;

export function nbsp(s: string, locale: Locale = 'en'): string {
  if (locale === 'ru') {
    return s
      .replace(russianShortWords, '$1\u00a0')
      .replace(/ (?=—)/g, '\u00a0')
      .replace(/(\d) (км|мин|м²|мес\.|%)(?!\p{L})/gu, '$1\u00a0$2');
  }

  return s
    .replace(shortWords, (match) => `${match.slice(0, -1)}\u00a0`)
    .replace(/(\d) (km|min|months|m²|m|%)(?![a-z])/gi, '$1\u00a0$2');
}
