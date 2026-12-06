import kk from './kk.json';
import ru from './ru.json';
import en from './en.json';

export const languages = ['kk', 'ru', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'kk';

export const languageNames: Record<Lang, { short: string; full: string }> = {
  kk: { short: 'ҚАЗ', full: 'Қазақша' },
  ru: { short: 'РУС', full: 'Русский' },
  en: { short: 'ENG', full: 'English' },
};

const dictionaries = { kk, ru, en };
export type Dict = typeof en;

export function t(lang: Lang): Dict {
  return dictionaries[lang] as Dict;
}

export const pageSlugs = ['home', 'about', 'learning', 'projects', 'beyond', 'contact'] as const;
export type PageKey = (typeof pageSlugs)[number];

/** URL of a page in a given language. Keeps the visitor on the same page when switching language. */
export function pageUrl(lang: Lang, page: PageKey): string {
  return page === 'home' ? `/${lang}/` : `/${lang}/${page}/`;
}

export function langPaths() {
  return languages.map((lang) => ({ params: { lang } }));
}
