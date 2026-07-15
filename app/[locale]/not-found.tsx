import Link from 'next/link';

export default function LocaleNotFound() {
  return (
    <section className="section-padding">
      <div className="container-width grid min-h-[70vh] place-items-center text-center">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">404</p>
          <h1 className="mt-4 text-4xl font-bold">Page not found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">The page you requested is unavailable or has moved.</p>
          <Link href="/en" className="focus-ring mt-8 inline-flex rounded-full bg-brand-500 px-6 py-3 font-semibold text-white">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
