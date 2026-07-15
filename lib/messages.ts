import en from '@/messages/en.json';
import fr from '@/messages/fr.json';
import sw from '@/messages/sw.json';
import zh from '@/messages/zh.json';
import ar from '@/messages/ar.json';
import rw from '@/messages/rw.json';
import type { Locale } from '@/lib/i18n';

export const messagesByLocale: Record<Locale, typeof en> = {
  en,
  fr,
  sw,
  zh,
  ar,
  rw
};
