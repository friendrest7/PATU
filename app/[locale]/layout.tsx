import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { AppProviders } from '@/components/providers';
import { DocumentSettings } from '@/components/document-settings';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { locales, rtlLocales, type Locale } from '@/lib/i18n';
import { messagesByLocale } from '@/lib/messages';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;

  if (!locales.includes(typedLocale)) {
    notFound();
  }

  const messages = messagesByLocale[typedLocale];
  const dir = rtlLocales.includes(typedLocale) ? 'rtl' : 'ltr';

  return (
    <div dir={dir} className={dir === 'rtl' ? 'rtl' : ''}>
      <NextIntlClientProvider locale={typedLocale} messages={messages}>
        <AppProviders>
          <DocumentSettings locale={typedLocale} dir={dir} />
          <div className="page-shell min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <Navbar locale={typedLocale} />
            <main>{children}</main>
            <Footer locale={typedLocale} />
          </div>
        </AppProviders>
      </NextIntlClientProvider>
    </div>
  );
}
