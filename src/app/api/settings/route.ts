import { NextResponse } from 'next/server';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const revalidate = 60;

const CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
};

export async function GET() {
  try {
    const docRef = doc(db, 'settings', 'site');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return NextResponse.json({ success: true, settings: snap.data() }, { headers: CACHE_HEADERS });
    }
    return NextResponse.json({ success: true, settings: null }, { headers: CACHE_HEADERS });
  } catch (error: unknown) {
    const code =
      error && typeof error === 'object' && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';
    if (code === 'permission-denied') {
      return NextResponse.json({ success: true, settings: null }, { headers: CACHE_HEADERS });
    }
    console.error('Error fetching site settings from Firestore:', error);
    return NextResponse.json({ success: false, settings: null });
  }
}
