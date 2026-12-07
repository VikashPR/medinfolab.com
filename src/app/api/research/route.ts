import { NextResponse } from 'next/server';
import { getResearchAreas } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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

  return NextResponse.json({ success: true, research: mapped });
}
