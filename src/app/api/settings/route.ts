import { NextResponse } from 'next/server';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const docRef = doc(db, 'settings', 'site');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return NextResponse.json({ success: true, settings: snap.data() });
    }
    return NextResponse.json({ success: true, settings: null });
  } catch (error: unknown) {
    const code =
      error && typeof error === 'object' && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';
    if (code === 'permission-denied') {
      return NextResponse.json({ success: true, settings: null });
    }
    console.error('Error fetching site settings from Firestore:', error);
    return NextResponse.json({ success: false, settings: null });
  }
}
