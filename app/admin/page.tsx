import { AdminEventTable } from '@/components/admin/admin-event-table';
import { listEvents } from '@/lib/events';

export default async function AdminPage() {
  const events = await listEvents({ limit: 50 });

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[#a85b14]">Admin dashboard</p>
          <h1 className="text-3xl font-semibold text-[#23150e]">Content operations</h1>
        </div>
        <div className="flex gap-3">
          <form action="/api/admin/refresh" method="post">
            <button className="rounded-2xl bg-[#23150e] px-5 py-3 text-sm font-medium text-white">Run manual refresh</button>
          </form>
        </div>
      </div>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-[24px] border border-[#eadbcb] bg-white p-5">Featured ranking control</div>
        <div className="rounded-[24px] border border-[#eadbcb] bg-white p-5">Image URL and image hint fields</div>
        <div className="rounded-[24px] border border-[#eadbcb] bg-white p-5">SEO title and description fields</div>
      </div>
      <AdminEventTable events={events} />
    </main>
  );
}
