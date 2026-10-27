import { NextResponse } from 'next/server';
import { getTeamMembers } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const items = await getTeamMembers();
  return NextResponse.json({ success: true, team: items });
}
