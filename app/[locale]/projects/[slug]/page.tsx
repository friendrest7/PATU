import { RoutePage } from '@/components/route-page';

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <RoutePage variant="project-detail" slug={slug} />;
}
