import { getRequestConfig } from 'next-intl/server';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';
import { messagesByLocale } from '@/lib/messages';

export default getRequestConfig(async ({ requestLocale }) => {
  const resolved = (await requestLocale) as string | undefined;
  const locale = (resolved && locales.includes(resolved as Locale) ? resolved : defaultLocale) as Locale;

  return {
    locale,
    messages: messagesByLocale[locale]
  };
});
