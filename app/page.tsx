import { EventGrid } from '@/components/event-grid';
import { FilterBar } from '@/components/filter-bar';
import { SearchForm } from '@/components/search-form';
import { SiteHeader } from '@/components/site-header';
import { NewsletterForm } from '@/components/newsletter/newsletter-form';
import { SeoLinkCards } from '@/components/seo/seo-link-cards';
import { listEvents, listFeaturedEvents } from '@/lib/events';

export default async function Home({
  searchParams
}: {
  searchParams: Promise<{ q?: string; category?: string; pricing?: string; featured?: string }>;
}) {
  const params = await searchParams;
  const q = params.q ?? '';
  const category = params.category ?? 'all';
  const pricing = params.pricing ?? 'all';
  const featuredParam = params.featured ?? 'all';

  const events = await listEvents({
    q,
    category,
    pricing,
    featured: featuredParam === 'featured',
    limit: 60,
    dateFrom: new Date().toISOString().slice(0, 10)
  });
  const featured = await listFeaturedEvents(4);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <SiteHeader />
      <section className="mb-10 rounded-[28px] border border-[#eadbcb] bg-white p-5 shadow-[0_18px_40px_rgba(117,76,36,0.08)] sm:p-6">
        <SearchForm defaultValue={q} />
        <FilterBar selectedCategory={category} selectedPricing={pricing} selectedFeatured={featuredParam} q={q} />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#7f5f49]">
          <p>{events.length} live events currently available</p>
          <div className="flex gap-3">
            <a href="/api/events" className="hover:text-[#23150e]">API</a>
            <a href="/seo/toronto-events-this-week" className="hover:text-[#23150e]">SEO page</a>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#23150e]">Featured now</h2>
          <a href="/?featured=featured" className="text-sm text-[#a85b14]">View all featured</a>
        </div>
        <EventGrid events={featured} />
      </section>

      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#23150e]">All upcoming events</h2>
        </div>
        <EventGrid events={events} />
      </section>

      <section className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <NewsletterForm />
        <div className="rounded-[28px] border border-[#eadbcb] bg-[#2d1b10] p-6 text-white">
          <p className="text-sm text-white/70">Product modules added</p>
          <ul className="mt-4 space-y-2 text-sm text-white/90">
            <li>User login with magic link</li>
            <li>Saved favourites</li>
            <li>Newsletter subscription capture</li>
            <li>SEO landing pages</li>
            <li>Admin event editing</li>
            <li>Featured ranking and image fields</li>
          </ul>
        </div>
      </section>

      <section className="pb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#23150e]">SEO landing pages</h2>
        </div>
        <SeoLinkCards />
      </section>
    </main>
  );
}
