import { locales } from '@/lib/i18n';
import { projects, newsItems } from '@/lib/site-data';

export default function sitemap() {
  const routes = ['', '/about', '/projects', '/news', '/gallery', '/team', '/join-us', '/support-us', '/contact'];
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const staticRoutes = locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date()
    }))
  );

  const projectRoutes = locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${baseUrl}/${locale}/projects/${project.slug}`,
      lastModified: new Date(project.startDate)
    }))
  );

  const newsRoutes = locales.flatMap((locale) =>
    newsItems.map((item) => ({
      url: `${baseUrl}/${locale}/news/${item.slug}`,
      lastModified: new Date(item.date)
    }))
  );

  return [...staticRoutes, ...projectRoutes, ...newsRoutes];
}
