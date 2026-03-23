import { NextRequest, NextResponse } from 'next/server';
import { getServiceSupabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    if (!email || typeof email !== 'string') return NextResponse.json({ message: 'Email is required.' }, { status: 400 });
    const supabase = getServiceSupabase();
    const { error } = await supabase.from('newsletter_subscribers').upsert({ email: email.toLowerCase(), city: 'Toronto', is_active: true }, { onConflict: 'email' });
    if (error) throw error;
    return NextResponse.json({ ok: true, message: 'You are subscribed to the weekly Toronto newsletter.' });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Subscription failed' }, { status: 500 });
  }
}
