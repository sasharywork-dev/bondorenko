import en, { type Content } from './content.en';
import ru from './content.ru';
import { LINK } from './content.shared';
import { getLocale, type Locale } from '../lib/locale';
import { nbsp } from '../lib/nbsp';

export { LINK };

const content = { en, ru };

function applyNbsp(value: Record<string, unknown>, locale: Locale): void {
  for (const key in value) {
    const child = value[key];
    if (typeof child === 'string') {
      if (!['href', 'phone', 'email'].includes(key) && child !== LINK) {
        value[key] = nbsp(child, locale);
      }
    } else if (child && typeof child === 'object') {
      applyNbsp(child as Record<string, unknown>, locale);
    }
  }
}

applyNbsp(en, 'en');
applyNbsp(ru, 'ru');

export function getContent(locale: string | undefined): Content {
  return content[getLocale(locale)];
}
