import { NextRequest, NextResponse } from 'next/server';
import { refreshEvents } from '@/lib/events';

function assertAdmin(request: NextRequest) {
  const key = process.env.ADMIN_API_KEY;
  const incoming = request.headers.get('x-admin-key') || request.nextUrl.searchParams.get('key');
  return Boolean(key && incoming && incoming === key);
}

export async function POST(request: NextRequest) {
  if (!assertAdmin(request)) return NextResponse.json({ error: 'Unauthorized. Provide ADMIN_API_KEY.' }, { status: 401 });
  try {
    const count = await refreshEvents();
    return NextResponse.json({ ok: true, refreshed: count });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Refresh failed' }, { status: 500 });
  }
}
