import Link from 'next/link';
import type { EventRecord } from '@/lib/types';

export function AdminEventTable({ events }: { events: EventRecord[] }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#eadbcb] bg-white shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
      <table className="min-w-full divide-y divide-[#eadbcb] text-sm">
        <thead className="bg-[#fff7ef]">
          <tr>
            <th className="px-5 py-4 text-left font-medium text-[#7f5f49]">Title</th>
            <th className="px-5 py-4 text-left font-medium text-[#7f5f49]">Date</th>
            <th className="px-5 py-4 text-left font-medium text-[#7f5f49]">Category</th>
            <th className="px-5 py-4 text-left font-medium text-[#7f5f49]">Featured</th>
            <th className="px-5 py-4 text-left font-medium text-[#7f5f49]">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f2e8dd] bg-white">
          {events.map((event) => (
            <tr key={event.id}>
              <td className="px-5 py-4 text-[#23150e]">{event.title}</td>
              <td className="px-5 py-4 text-[#7f5f49]">{event.date}</td>
              <td className="px-5 py-4 text-[#7f5f49]">{event.category}</td>
              <td className="px-5 py-4 text-[#7f5f49]">{event.featured ? `Yes · ${event.featured_rank}` : 'No'}</td>
              <td className="px-5 py-4"><Link href={`/admin/events/${event.id}`} className="text-[#a85b14] hover:underline">Edit</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
