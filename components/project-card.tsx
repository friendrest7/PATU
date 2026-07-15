'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '@/lib/utils';

type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  country: string;
  status: string;
  sdgGoal: string;
  budget: number;
  startDate: string;
  endDate: string;
  progress: number;
  image: string;
};

export function ProjectCard({
  project,
  locale,
  viewLabel = 'View',
  progressLabel = 'Progress'
}: {
  project: Project;
  locale: string;
  viewLabel?: string;
  progressLabel?: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="glass-panel group overflow-hidden rounded-3xl"
    >
      <div className="relative h-56">
        <Image src={project.image} alt={project.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
          {project.status}
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{project.category}</p>
          <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-300">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {project.country}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" /> {project.startDate} - {project.endDate}
          </span>
          <span>{project.sdgGoal}</span>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span>{progressLabel}</span>
            <span>{project.progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-emerald-400" style={{ width: `${project.progress}%` }} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-brand-700 dark:text-brand-300">{formatCurrency(project.budget)}</span>
          <Link
            href={`/${locale}/projects/${project.slug}`}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white"
          >
            {viewLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
