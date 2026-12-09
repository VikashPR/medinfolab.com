import { NextResponse } from 'next/server';
import { getFacilities } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const items = await getFacilities();
  const mapped = items.map((f: any) => ({
    ...f,
    id: f.id,
    name: f.name || f.title || f.slug,
    slug: f.slug || "",
    category: f.category || f.tag || "General",
    summary: f.summary || f.description || f.desc || "",
    imageUrl: f.imageUrl || "",
    order: f.order ?? f.orderIndex ?? 999,
  }));
  return NextResponse.json({ success: true, facilities: mapped });
}
