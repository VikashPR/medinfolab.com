import { NextResponse } from 'next/server';
import { getPublications } from '@/lib/content';
import { generateBibTeX } from '@/lib/openalex-sync';

export const revalidate = 60;

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
};

export async function GET() {
  const items = await getPublications();
  const mapped = items.map((p: any) => {
    const authorsArr = Array.isArray(p.authors)
      ? p.authors
      : typeof p.authors === 'string' && p.authors.length > 0
      ? p.authors.split(',').map((a: string) => a.trim())
      : ['Nagarajan Ganapathy'];

    const authorsStr = authorsArr.join(', ');

    const bibtex =
      p.bibtex ||
      generateBibTeX({
        title: p.title || 'Untitled Publication',
        authors: authorsArr,
        venue: p.venue || p.journal || 'MINDH Lab',
        year: p.year || 2026,
        type: p.type || p.topic || 'Journal article',
        url: p.url || p.doiUrl || '#',
      });

    return {
      id: p.id,
      title: p.title,
      authors: authorsStr,
      journal: p.venue || p.journal || '',
      year: p.year || '',
      topic: p.type || p.topic || 'Research',
      abstract: p.abstract || '',
      doiUrl: p.url || p.doiUrl || '',
      bibtex,
      orderIndex: p.order || 0,
    };
  });
  return NextResponse.json({ success: true, publications: mapped }, { headers: CACHE_HEADERS });
}
