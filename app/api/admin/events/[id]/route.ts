import { NextRequest, NextResponse } from 'next/server';
import { updateEvent } from '@/lib/events';

function assertAdmin(request: NextRequest) {
  const key = process.env.ADMIN_API_KEY;
  return Boolean(key && request.headers.get('x-admin-key') === key);
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!assertAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { id } = await params;
    const payload = await request.json();
    const event = await updateEvent(id, payload);
    return NextResponse.json({ ok: true, event });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Update failed' }, { status: 500 });
  }
}
