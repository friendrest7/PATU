'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { socialLinks } from '@/lib/site-data';
import { useTranslations } from 'next-intl';

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      <div className="container-width section-padding">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="text-lg font-semibold">PATU Eco Innovation</p>
            <p className="max-w-sm text-sm text-slate-300">{t('mission')}</p>
          </div>
          <div>
            <h3 className="font-semibold">{t('quickLinks')}</h3>
            <div className="mt-4 grid gap-2 text-sm text-slate-300">
              {['about', 'projects', 'news', 'gallery', 'team', 'contact'].map((item) => (
                <Link key={item} href={`/${locale}/${item}`} className="flex items-center gap-2 transition hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                  {nav(item as any)}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold">{t('contact')}</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                hello@patu-eco.org
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +250 788 000 000
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Kigali, Rwanda
              </p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold">{t('newsletter')}</h3>
            <p className="mt-4 text-sm text-slate-300">{t('newsletterCopy')}</p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="Email"
                className="focus-ring min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400"
              />
              <button className="focus-ring rounded-full bg-brand-500 px-4 py-3 text-sm font-semibold text-white">{t('subscribe')}</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright')}</p>
          <div className="flex gap-4">
            <Link href={`/${locale}/privacy`}>Privacy Policy</Link>
            <Link href={`/${locale}/terms`}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
