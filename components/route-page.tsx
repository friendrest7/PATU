'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeInfo,
  CalendarDays,
  CheckCircle2,
  Heart,
  Leaf,
  MapPin,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatedCounter } from '@/components/animated-counter';
import { SectionHeading } from '@/components/section-heading';
import { ProjectCard } from '@/components/project-card';
import { JoinForm } from '@/components/forms/join-form';
import { DonationForm } from '@/components/forms/donation-form';
import { ContactForm } from '@/components/forms/contact-form';
import { AuthForm } from '@/components/forms/auth-form';
import { formatCurrency, cn } from '@/lib/utils';
import { galleryItems, heroStats, newsItems, projects, teamMembers } from '@/lib/site-data';

type Variant =
  | 'home'
  | 'about'
  | 'projects'
  | 'project-detail'
  | 'news'
  | 'gallery'
  | 'team'
  | 'join-us'
  | 'support-us'
  | 'contact'
  | 'auth-login'
  | 'auth-register'
  | 'auth-forgot'
  | 'auth-reset'
  | 'auth-verify'
  | 'simple';

export function RoutePage({ variant, slug }: { variant: Variant; slug?: string }) {
  const locale = useLocale();
  const t = useTranslations(variant);
  const common = useTranslations('common');
  const [query, setQuery] = useState('');

  const selectedProject = useMemo(() => projects.find((project) => project.slug === slug) ?? projects[0], [slug]);
  const relatedProjects = projects.filter((project) => project.slug !== selectedProject.slug).slice(0, 3);
  const featuredNews = newsItems[0];

  if (variant === 'home') {
    return (
      <>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image src="/assets/4.png" alt="Sustainable development" fill priority className="object-cover opacity-35" />
            <div className="absolute inset-0 bg-radial-green" />
          </div>
          <div className="relative container-width section-padding min-h-[88vh] flex items-center">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  {t('eyebrow')}
                </div>
                <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {t('headline')}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{t('description')}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href={`/${locale}/join-us`} className="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-glow">
                    {t('joinUs')} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/${locale}/support-us`} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur">
                    {t('supportUs')}
                  </Link>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {heroStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="glass-panel rounded-3xl p-5 text-slate-900 dark:text-white"
                    >
                      <AnimatedCounter value={stat.value} />
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="glass-panel overflow-hidden rounded-[2rem] border-white/20 shadow-glass">
                <Image src="/assets/2.png" alt="Community recycling" width={900} height={1100} className="h-[680px] w-full object-cover" />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width">
            <SectionHeading eyebrow={t('impactEyebrow')} title={t('impactTitle')} description={t('impactDescription')} />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {[
                { icon: Leaf, title: t('featureOneTitle'), text: t('featureOneText') },
                { icon: Users, title: t('featureTwoTitle'), text: t('featureTwoText') },
                { icon: ShieldCheck, title: t('featureThreeTitle'), text: t('featureThreeText') }
              ].map((item) => (
                <div key={item.title} className="glass-panel rounded-3xl p-6">
                  <item.icon className="h-11 w-11 text-brand-500" />
                  <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding mesh-bg">
          <div className="container-width">
            <SectionHeading eyebrow={t('projectsEyebrow')} title={t('projectsTitle')} description={t('projectsDescription')} />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} locale={locale} viewLabel={t('view')} progressLabel={t('progress')} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-panel rounded-3xl p-8">
              <SectionHeading eyebrow={t('newsEyebrow')} title={t('newsTitle')} description={t('newsDescription')} />
              <div className="mt-8 space-y-4">
                {newsItems.slice(0, 2).map((item) => (
                  <article key={item.slug} className="rounded-2xl border border-white/10 bg-white/70 p-4 dark:bg-slate-900/70">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{item.category}</p>
                    <h3 className="mt-2 font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.excerpt}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image src="/assets/5.png" alt="Volunteer story" width={1200} height={800} className="h-full min-h-[420px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-sm uppercase tracking-[0.2em] text-brand-300">{t('storyEyebrow')}</p>
                <h3 className="mt-2 text-3xl font-bold">{t('storyTitle')}</h3>
                <p className="mt-3 max-w-xl text-sm text-slate-200">{t('storyDescription')}</p>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (variant === 'about') {
    return (
      <section className="section-padding">
        <div className="container-width grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="text-xl font-semibold">{t('mission')}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{t('missionText')}</p>
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="text-xl font-semibold">{t('vision')}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{t('visionText')}</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: t('valueOne'), text: t('valueOneText'), icon: Heart },
                { title: t('valueTwo'), text: t('valueTwoText'), icon: Leaf },
                { title: t('valueThree'), text: t('valueThreeText'), icon: CheckCircle2 },
                { title: t('valueFour'), text: t('valueFourText'), icon: Users }
              ].map((item) => (
                <div key={item.title} className="glass-panel rounded-3xl p-5">
                  <item.icon className="h-10 w-10 text-brand-500" />
                  <h4 className="mt-4 font-semibold">{item.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="text-xl font-semibold">{t('timeline')}</h3>
              <div className="mt-6 space-y-4">
                {[
                  ['2019', t('timelineOne')],
                  ['2021', t('timelineTwo')],
                  ['2024', t('timelineThree')],
                  ['2026', t('timelineFour')]
                ].map(([year, text]) => (
                  <div key={year} className="flex gap-4">
                    <div className="w-16 font-semibold text-brand-600 dark:text-brand-300">{year}</div>
                    <div className="flex-1 rounded-2xl border border-white/10 bg-white/60 p-4 dark:bg-slate-900/60">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'projects') {
    const filtered = projects.filter((project) =>
      [project.title, project.description, project.category, project.country, project.status, project.sdgGoal]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase())
    );

    return (
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('searchPlaceholder')}
                className="focus-ring w-full rounded-full border border-slate-200 bg-white py-3 pl-11 pr-4 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-300">
              {t('filteredCount', { count: filtered.length })}
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} viewLabel={t('view')} progressLabel={t('progress')} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'project-detail') {
    return (
      <section className="section-padding">
        <div className="container-width grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image src={selectedProject.image} alt={selectedProject.title} width={1400} height={900} className="h-[420px] w-full object-cover" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {selectedProject.gallery.map((image) => (
                <div key={image} className="relative h-32 overflow-hidden rounded-2xl">
                  <Image src={image} alt={selectedProject.title} fill className="object-cover" />
                </div>
              ))}
            </div>
            <div className="glass-panel rounded-3xl p-8">
              <h1 className="text-3xl font-bold">{selectedProject.title}</h1>
              <p className="mt-4 text-slate-600 dark:text-slate-300">{selectedProject.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  [t('category'), selectedProject.category],
                  [t('country'), selectedProject.country],
                  [t('status'), selectedProject.status],
                  [t('sdgGoal'), selectedProject.sdgGoal],
                  [t('budget'), formatCurrency(selectedProject.budget)],
                  [t('dates'), `${selectedProject.startDate} - ${selectedProject.endDate}`]
                ].map(([label, value]) => (
                  <div key={label as string} className="rounded-2xl border border-white/10 bg-white/60 p-4 dark:bg-slate-900/60">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                    <p className="mt-2 font-semibold">{value as string}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="text-xl font-semibold">{t('objectives')}</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {[t('objectiveOne'), t('objectiveTwo'), t('objectiveThree')].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="text-xl font-semibold">{t('supportProject')}</h2>
              <div className="mt-4 flex gap-3">
                <Link href={`/${locale}/support-us`} className="focus-ring inline-flex flex-1 items-center justify-center rounded-full bg-brand-500 px-4 py-3 font-semibold text-white">
                  {t('support')}
                </Link>
                <Link href={`/${locale}/join-us`} className="focus-ring inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 px-4 py-3 font-semibold dark:border-slate-800">
                  {t('join')}
                </Link>
              </div>
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="text-xl font-semibold">{t('relatedProjects')}</h2>
              <div className="mt-4 space-y-4">
                {relatedProjects.map((project) => (
                  <Link key={project.slug} href={`/${locale}/projects/${project.slug}`} className="block rounded-2xl border border-white/10 bg-white/60 p-4 dark:bg-slate-900/60">
                    <p className="font-semibold">{project.title}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{project.country}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'news') {
    return (
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="glass-panel overflow-hidden rounded-[2rem]">
              <Image src={featuredNews.image} alt={featuredNews.title} width={1200} height={780} className="h-[360px] w-full object-cover" />
              <div className="p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{featuredNews.category}</p>
                <h3 className="mt-3 text-2xl font-bold">{featuredNews.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{featuredNews.excerpt}</p>
              </div>
            </article>
            <div className="space-y-4">
              {newsItems.map((item) => (
                <article key={item.slug} className="glass-panel rounded-3xl p-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'gallery') {
    return (
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <motion.figure key={item.image} whileHover={{ scale: 1.01 }} className="glass-panel overflow-hidden rounded-[2rem]">
                <Image src={item.image} alt={item.title} width={900} height={700} className="h-72 w-full object-cover" />
                <figcaption className="flex items-center justify-between p-5 text-sm font-medium">
                  <span>{item.title}</span>
                  {item.type === 'video' ? <PlayCircle className="h-4 w-4" /> : <BadgeInfo className="h-4 w-4" />}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'team') {
    return (
      <section className="section-padding">
        <div className="container-width">
          <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <article key={member.name} className="glass-panel overflow-hidden rounded-[2rem]">
                <Image src={member.image} alt={member.name} width={600} height={600} className="h-72 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-300">{member.position}</p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{member.biography}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'join-us') {
    return (
      <section className="section-padding">
        <div className="container-width grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-semibold">{t('whyVolunteer')}</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{t('whyVolunteerText')}</p>
            </div>
          </div>
          <div className="glass-panel rounded-[2rem] p-6">
            <JoinForm t={t} />
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'support-us') {
    return (
      <section className="section-padding">
        <div className="container-width grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
            <div className="space-y-4">
              {[
                [10, t('impactTen')],
                [50, t('impactFifty')],
                [100, t('impactHundred')]
              ].map(([amount, impact]) => (
                <div key={amount as number} className="glass-panel rounded-3xl p-5">
                  <p className="font-semibold">${amount}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{impact}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-[2rem] p-6">
            <DonationForm t={t} />
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'contact') {
    return (
      <section className="section-padding">
        <div className="container-width grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
            <div className="glass-panel rounded-[2rem] overflow-hidden">
              <div className="h-72 bg-[linear-gradient(135deg,rgba(34,197,94,0.2),rgba(14,165,233,0.15))] p-6">
                <div className="flex h-full items-end justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{t('office')}</p>
                    <p className="mt-2 text-2xl font-bold">Kigali, Rwanda</p>
                  </div>
                  <MapPin className="h-12 w-12 text-brand-500" />
                </div>
              </div>
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-semibold">{t('faqTitle')}</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {[t('faqOne'), t('faqTwo'), t('faqThree')].map((item) => (
                  <p key={item} className="rounded-2xl border border-white/10 bg-white/60 p-4 dark:bg-slate-900/60">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="glass-panel rounded-[2rem] p-6">
            <ContactForm t={t} />
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'simple' && slug) {
    const news = newsItems.find((item) => item.slug === slug);
    if (news) {
      return (
        <section className="section-padding">
          <div className="container-width grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="glass-panel overflow-hidden rounded-[2rem]">
              <Image src={news.image} alt={news.title} width={1200} height={800} className="h-[360px] w-full object-cover" />
              <div className="p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{news.category}</p>
                <h1 className="mt-3 text-3xl font-bold">{news.title}</h1>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">{news.author} - {news.date}</p>
                <p className="mt-6 text-slate-600 dark:text-slate-300">{news.excerpt}</p>
              </div>
            </div>
            <div className="glass-panel rounded-[2rem] p-8">
              <h2 className="text-xl font-semibold">Article details</h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Use this page for the full article, comments, and related stories.
              </p>
            </div>
          </div>
        </section>
      );
    }
  }

  const authCopy = {
    login: [t('loginTitle'), t('loginDescription')],
    register: [t('registerTitle'), t('registerDescription')],
    forgot: [t('forgotTitle'), t('forgotDescription')],
    reset: [t('resetTitle'), t('resetDescription')],
    verify: [t('verifyTitle'), t('verifyDescription')]
  } as const;

  if (variant.startsWith('auth-')) {
    const [title, description] = authCopy[
      variant.replace('auth-', '') as keyof typeof authCopy
    ];
    const authVariant = variant.replace('auth-', '') as 'login' | 'register' | 'forgot' | 'reset' | 'verify';
    return (
      <section className="section-padding">
        <div className="container-width grid min-h-[70vh] place-items-center">
          <div className="glass-panel w-full max-w-lg rounded-[2rem] p-8">
            <div className="mb-6 flex items-center gap-3 text-brand-600 dark:text-brand-300">
              <ShieldCheck className="h-6 w-6" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">{common('authentication')}</span>
            </div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
            <div className="mt-8">
              <AuthForm variant={authVariant} t={t} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding">
      <div className="container-width">
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
      </div>
    </section>
  );
}
