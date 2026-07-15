export const locales = ['en', 'fr', 'sw', 'zh', 'ar', 'rw'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';
export const rtlLocales: Locale[] = ['ar'];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  sw: 'Kiswahili',
  zh: '简体中文',
  ar: 'العربية',
  rw: 'Kinyarwanda'
};
