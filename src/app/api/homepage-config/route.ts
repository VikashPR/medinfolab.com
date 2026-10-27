import { NextResponse } from 'next/server';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const docRef = doc(db, 'settings', 'homepage');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return NextResponse.json({ success: true, data: snap.data() });
    }
    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    console.error('Error fetching homepage config from Firestore:', error);
    return NextResponse.json({ success: false, data: null });
  }
}
