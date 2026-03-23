import { notFound } from 'next/navigation';
import { AdminEventEditor } from '@/components/admin/admin-event-editor';
import { getEventById } from '@/lib/events';

export default async function AdminEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-sm text-[#a85b14]">Admin editor</p>
        <h1 className="text-3xl font-semibold text-[#23150e]">{event.title}</h1>
      </div>
      <AdminEventEditor event={event} />
    </main>
  );
}
