import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="mb-8 rounded-[32px] border border-[#eadbcb] bg-white/90 p-6 shadow-[0_20px_50px_rgba(117,76,36,0.08)] backdrop-blur sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-full bg-[#fff3e7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#a85b14]">
          CityScout Toronto
        </div>
        <nav className="flex flex-wrap gap-3 text-sm text-[#7f5f49]">
          <Link href="/favorites">Favorites</Link>
          <Link href="/newsletter">Newsletter</Link>
          <Link href="/login">Login</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr] lg:items-end">
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-[#23150e] sm:text-5xl">
            Discover Toronto events with a brand-ready consumer experience
          </h1>
          <p className="max-w-3xl text-base leading-7 text-[#6f5442]">
            Browse live listings, save favourites, subscribe to weekly picks, and publish curated SEO landing pages from one modern events platform.
          </p>
        </div>
        <div className="grid gap-3 rounded-[28px] bg-[#2d1b10] p-5 text-white">
          <p className="text-sm text-white/70">Built-in product blocks</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/10 p-3">Auth + favourites</div>
            <div className="rounded-2xl bg-white/10 p-3">Newsletter list</div>
            <div className="rounded-2xl bg-white/10 p-3">SEO pages</div>
            <div className="rounded-2xl bg-white/10 p-3">Admin edits</div>
          </div>
        </div>
      </div>
    </header>
  );
}
