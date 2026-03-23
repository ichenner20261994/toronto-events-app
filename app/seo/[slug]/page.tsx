import type { Metadata } from 'next';
import { EventGrid } from '@/components/event-grid';
import { listEvents } from '@/lib/events';

const SEO_PAGES: Record<string, { title: string; description: string; filters: { category?: string; pricing?: string } }> = {
  'toronto-events-this-week': {
    title: 'Toronto Events This Week',
    description: 'Browse curated Toronto events happening this week, from concerts and exhibits to food pop-ups and family activities.',
    filters: {}
  },
  'best-family-events-in-toronto': {
    title: 'Best Family Events in Toronto',
    description: 'A curated list of family-friendly Toronto events with kid-approved picks and weekend activities.',
    filters: { category: 'Family & Kids' }
  },
  'free-things-to-do-in-toronto': {
    title: 'Free Things to Do in Toronto',
    description: 'Find free Toronto events, public programming, markets, and exhibitions worth adding to your week.',
    filters: { pricing: 'free' }
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = SEO_PAGES[slug];
  if (!page) return {};
  return { title: page.title, description: page.description };
}

export default async function SeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SEO_PAGES[slug];
  if (!page) return null;
  const events = await listEvents({ ...page.filters, limit: 24, dateFrom: new Date().toISOString().slice(0, 10) });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-8 rounded-[28px] border border-[#eadbcb] bg-white p-6 shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
        <p className="text-sm text-[#a85b14]">SEO landing page</p>
        <h1 className="mt-2 text-4xl font-semibold text-[#23150e]">{page.title}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#7f5f49]">{page.description}</p>
      </section>
      <EventGrid events={events} />
    </main>
  );
}
