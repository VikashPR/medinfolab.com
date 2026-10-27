import { NextRequest, NextResponse } from 'next/server';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const colRef = collection(db, 'inquiries');
    await addDoc(colRef, {
      ...data,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ success: true, message: 'Inquiry received successfully.' });
  } catch (error: any) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to submit inquiry.' },
      { status: 500 }
    );
  }
}
