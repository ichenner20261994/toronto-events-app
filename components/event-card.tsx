import Link from 'next/link';
import type { EventRecord } from '@/lib/types';
import { formatDateLabel } from '@/lib/utils';
import { FavoriteButton } from '@/components/auth/favorite-button';

export function EventCard({ event }: { event: EventRecord }) {
  return (
    <article className="overflow-hidden rounded-[30px] border border-[#eadbcb] bg-white shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
      <div className="h-48 w-full bg-gradient-to-br from-[#fff3e7] to-[#f4e4d4]">
        {event.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={event.image_url} alt={event.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col justify-end bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.16),_transparent_36%),linear-gradient(180deg,_#fff7ef,_#f4e4d4)] p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#a85b14]">{event.category}</p>
            <p className="mt-2 text-lg font-semibold text-[#23150e]">{event.image_hint || 'Curated event image pending'}</p>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-2 flex flex-wrap gap-2">
              {event.featured ? <span className="rounded-full bg-[#fff3e7] px-2.5 py-1 text-xs font-medium text-[#a85b14]">Featured</span> : null}
              <span className="rounded-full bg-[#f4eee8] px-2.5 py-1 text-xs font-medium text-[#6e5745]">{event.pricing === 'free' ? 'Free' : event.price}</span>
            </div>
            <h2 className="text-lg font-semibold text-[#23150e]">
              <Link href={`/events/${event.slug}`} className="hover:underline">{event.title}</Link>
            </h2>
          </div>
          <FavoriteButton eventId={event.id} />
        </div>
        <div className="space-y-1 text-sm text-[#7f5f49]">
          <p>{formatDateLabel(event.event_date)}{event.time ? ` · ${event.time}` : ''}</p>
          <p>{event.venue}</p>
          <p>{event.neighbourhood || event.category}</p>
        </div>
        <p className="text-sm leading-6 text-[#7f5f49]">{event.description}</p>
        <div className="flex items-center justify-between gap-3 pt-1">
          <Link href={`/events/${event.slug}`} className="text-sm font-medium text-[#a85b14] hover:underline">View details</Link>
          {event.source_url ? <a href={event.source_url} target="_blank" rel="noreferrer" className="text-sm text-[#7f5f49] hover:text-[#23150e]">Source</a> : null}
        </div>
      </div>
    </article>
  );
}
