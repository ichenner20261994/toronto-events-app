import Link from 'next/link';

const cards = [
  { slug: 'toronto-events-this-week', title: 'Toronto Events This Week', copy: 'A weekly landing page for your strongest search intent keyword.' },
  { slug: 'best-family-events-in-toronto', title: 'Best Family Events in Toronto', copy: 'A category-focused page that can rank for kid and family discovery terms.' },
  { slug: 'free-things-to-do-in-toronto', title: 'Free Things to Do in Toronto', copy: 'An evergreen SEO page based on free listings already in your database.' }
];

export function SeoLinkCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <Link key={card.slug} href={`/seo/${card.slug}`} className="rounded-[28px] border border-[#eadbcb] bg-white p-5 shadow-[0_18px_40px_rgba(117,76,36,0.06)] hover:-translate-y-0.5">
          <p className="mb-2 text-sm text-[#a85b14]">SEO page</p>
          <h3 className="mb-2 text-lg font-semibold text-[#23150e]">{card.title}</h3>
          <p className="text-sm leading-6 text-[#7f5f49]">{card.copy}</p>
        </Link>
      ))}
    </div>
  );
}
