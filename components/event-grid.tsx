import type { EventRecord } from '@/lib/types';
import { EventCard } from '@/components/event-card';

export function EventGrid({ events }: { events: EventRecord[] }) {
  if (!events.length) {
    return <div className="rounded-[28px] border border-dashed border-[#eadbcb] bg-white p-10 text-center text-[#7f5f49]">No events matched your filters.</div>;
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {events.map((event) => <EventCard key={event.id} event={event} />)}
    </div>
  );
}
