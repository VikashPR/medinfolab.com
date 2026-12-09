import { NextResponse } from 'next/server';
import { getDocument } from '@/lib/firestore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = await getDocument<Record<string, unknown>>('settings', 'site');
  return NextResponse.json({ success: true, settings });
}
