'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { localeNames, locales, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const params = useParams<{ locale: Locale }>();
  const currentLocale = params?.locale ?? 'en';

  return (
    <div className="flex flex-wrap gap-2">
      {locales.map((locale) => {
        const nextPath = pathname.replace(`/${currentLocale}`, `/${locale}`);
        return (
          <Link
            key={locale}
            href={nextPath}
            className={cn(
              'focus-ring rounded-full border px-3 py-1.5 text-xs font-semibold transition',
              locale === currentLocale
                ? 'border-brand-500/40 bg-brand-500/10 text-brand-700 dark:text-brand-300'
                : 'border-white/15 bg-white/50 text-slate-600 dark:bg-slate-900/50 dark:text-slate-300'
            )}
          >
            {localeNames[locale]}
          </Link>
        );
      })}
    </div>
  );
}
