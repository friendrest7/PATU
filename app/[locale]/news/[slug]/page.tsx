import { RoutePage } from '@/components/route-page';

export default async function NewsDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <RoutePage variant="simple" slug={slug} />;
}
