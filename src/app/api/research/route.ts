import { NextResponse } from 'next/server';
import { getResearchAreas } from '@/lib/content';

export const revalidate = 60;

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
};

export async function GET() {
  const items = await getResearchAreas();
  const mapped = items
    .map((r: any, idx: number) => ({
      id: r.id,
      slug: r.slug || r.id,
      title: r.title || '',
      subtitle: r.subtitle || r.summary || '',
      summary: r.summary || r.description || '',
      description: r.description || r.summary || '',
      imageUrl: r.imageUrl || '',
      technologies: Array.isArray(r.technologies) ? r.technologies : [],
      metrics: Array.isArray(r.metrics) ? r.metrics : [],
      icon: r.icon || 'Activity',
      grantNumber: r.grantNumber || '',
      status: r.status || 'Active',
      published: r.published !== false,
      order: r.order ?? r.orderIndex ?? idx + 1,
      orderIndex: r.order ?? r.orderIndex ?? idx + 1,
    }))
    .sort((a, b) => a.order - b.order);

  return NextResponse.json({ success: true, research: mapped }, { headers: CACHE_HEADERS });
}
