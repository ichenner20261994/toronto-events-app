export function SearchForm({ defaultValue = '' }: { defaultValue?: string }) {
  return (
    <form className="mb-5 flex flex-col gap-3 sm:flex-row" action="/" method="get">
      <input
        type="text"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search events, venues, neighborhoods"
        className="w-full rounded-2xl border border-[#eadbcb] bg-white px-4 py-3 text-sm text-[#23150e] placeholder:text-[#9a7e6a]"
      />
      <button type="submit" className="rounded-2xl bg-[#23150e] px-5 py-3 text-sm font-medium text-white hover:opacity-90">
        Search
      </button>
    </form>
  );
}
