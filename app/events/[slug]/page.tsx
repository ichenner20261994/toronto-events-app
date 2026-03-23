import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FavoriteButton } from '@/components/auth/favorite-button';
import { getEventBySlug } from '@/lib/events';
import { formatDateLabel } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};
  return {
    title: event.seo_title || event.title,
    description: event.seo_description || event.description,
    openGraph: {
      title: event.seo_title || event.title,
      description: event.seo_description || event.description,
      images: event.image_url ? [event.image_url] : []
    }
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <a href="/" className="mb-6 inline-block text-sm text-[#7f5f49] hover:text-[#23150e]">← Back to events</a>
      <article className="overflow-hidden rounded-[32px] border border-[#eadbcb] bg-white shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
        <div className="h-72 bg-gradient-to-br from-[#fff3e7] to-[#f4e4d4]">
          {event.image_url ? <img src={event.image_url} alt={event.title} className="h-full w-full object-cover" /> : null}
        </div>
        <div className="space-y-6 p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#f4eee8] px-3 py-1 text-xs font-medium text-[#6e5745]">{event.category}</span>
                <span className="rounded-full bg-[#fff3e7] px-3 py-1 text-xs font-medium text-[#a85b14]">{event.pricing === 'free' ? 'Free' : event.price}</span>
              </div>
              <h1 className="text-3xl font-semibold text-[#23150e]">{event.title}</h1>
              <p className="max-w-2xl text-base leading-7 text-[#7f5f49]">{event.description}</p>
            </div>
            <FavoriteButton eventId={event.id} />
          </div>
          <div className="grid gap-5 rounded-3xl border border-[#eadbcb] bg-[#fffaf5] p-6 sm:grid-cols-2">
            <div><p className="text-xs uppercase tracking-[0.16em] text-[#7f5f49]">Date</p><p className="mt-2 text-base font-medium text-[#23150e]">{formatDateLabel(event.event_date)}{event.time ? ` · ${event.time}` : ''}</p></div>
            <div><p className="text-xs uppercase tracking-[0.16em] text-[#7f5f49]">Venue</p><p className="mt-2 text-base font-medium text-[#23150e]">{event.venue}</p></div>
            <div><p className="text-xs uppercase tracking-[0.16em] text-[#7f5f49]">Neighbourhood</p><p className="mt-2 text-base font-medium text-[#23150e]">{event.neighbourhood || 'Toronto'}</p></div>
            <div><p className="text-xs uppercase tracking-[0.16em] text-[#7f5f49]">Source</p>{event.source_url ? <a href={event.source_url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-base font-medium text-[#a85b14] hover:underline">{event.source_name ?? 'Open source page'}</a> : <p className="mt-2 text-base font-medium text-[#23150e]">Unavailable</p>}</div>
          </div>
        </div>
      </article>
    </main>
  );
}
