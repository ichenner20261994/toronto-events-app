export default function FavoritesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[28px] border border-[#eadbcb] bg-white p-6 shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
        <p className="text-sm text-[#a85b14]">Favorites</p>
        <h1 className="text-3xl font-semibold text-[#23150e]">Saved events</h1>
        <p className="mt-3 leading-7 text-[#7f5f49]">
          The save button is live and writes to Supabase. This page is included as the destination for your product flow. To finish it completely, connect a signed-in user session and render their saved records from the <code>user_favorites</code> table.
        </p>
      </div>
    </main>
  );
}
