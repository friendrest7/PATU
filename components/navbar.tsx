'use client';

import Link from 'next/link';
import { Menu, X, Leaf } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageSwitcher } from '@/components/language-switcher';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/about', key: 'about' },
  { href: '/projects', key: 'projects' },
  { href: '/news', key: 'news' },
  { href: '/gallery', key: 'gallery' },
  { href: '/team', key: 'team' },
  { href: '/join-us', key: 'joinUs' },
  { href: '/support-us', key: 'supportUs' },
  { href: '/contact', key: 'contact' }
];

export function Navbar({ locale }: { locale: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const nav = useTranslations('nav');

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-xl dark:bg-slate-950/70">
      <div className="container-width flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="focus-ring flex items-center gap-3 rounded-full px-2 py-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-300">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold tracking-tight">PATU Eco</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={`/${locale}${item.href}`}
              className={cn(
                'text-sm font-medium transition hover:text-brand-600 dark:hover:text-brand-300',
                pathname === `/${locale}${item.href}` && 'text-brand-600 dark:text-brand-300'
              )}
            >
              {nav(item.key as never)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <button
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/70 lg:hidden dark:bg-slate-900/70"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-white/95 px-4 py-4 backdrop-blur-xl dark:bg-slate-950/95 lg:hidden">
          <div className="container-width space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-2xl border border-white/10 bg-white/70 px-4 py-3 text-sm font-medium dark:bg-slate-900/70"
                >
                  {nav(item.key as never)}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
