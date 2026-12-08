import { NextResponse } from 'next/server';
import { getNewsItems } from '@/lib/content';

export const revalidate = 60;

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
};

export async function GET() {
  const items = await getNewsItems();
  const mapped = items
    .map((n: any, idx: number) => ({
      id: n.id,
      slug: n.slug || n.id,
      title: n.title || '',
      summary: n.summary || n.description || '',
      description: n.description || n.summary || '',
      date: n.date || '',
      category: n.category || 'General',
      image: n.imageUrl || n.image || '',
      imageUrl: n.imageUrl || n.image || '',
      url: n.url || n.linkUrl || '#',
      linkUrl: n.url || n.linkUrl || '#',
      published: n.published !== false,
      order: n.order ?? n.orderIndex ?? idx + 1,
      orderIndex: n.order ?? n.orderIndex ?? idx + 1,
    }))
    .sort((a, b) => {
      const timeA = Date.parse(a.date || '');
      const timeB = Date.parse(b.date || '');
      if (!Number.isNaN(timeA) && !Number.isNaN(timeB) && timeA !== timeB) {
        return timeB - timeA;
      }
      return a.order - b.order;
    });

  return NextResponse.json({ success: true, news: mapped }, { headers: CACHE_HEADERS });
}
