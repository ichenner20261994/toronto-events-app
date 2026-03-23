import { NextRequest, NextResponse } from 'next/server';
import { listEvents } from '@/lib/events';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') ?? undefined;
    const category = searchParams.get('category') ?? undefined;
    const pricing = searchParams.get('pricing') ?? undefined;
    const limit = searchParams.get('limit');
    const featured = searchParams.get('featured') === 'true';
    const events = await listEvents({ q, category, pricing, featured, limit: limit ? Number(limit) : 100 });
    return NextResponse.json({ events, count: events.length });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
