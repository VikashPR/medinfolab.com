import { NextResponse } from 'next/server';
import { getTeamMembers } from '@/lib/content';

export const revalidate = 60;

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
};

export async function GET() {
  const items = await getTeamMembers();
  return NextResponse.json({ success: true, team: items }, { headers: CACHE_HEADERS });
}
