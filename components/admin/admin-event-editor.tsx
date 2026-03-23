'use client';

import { useState } from 'react';
import type { EventRecord } from '@/lib/types';

export function AdminEventEditor({ event }: { event: EventRecord }) {
  const [form, setForm] = useState({
    title: event.title,
    description: event.description,
    venue: event.venue,
    neighbourhood: event.neighbourhood || '',
    image_url: event.image_url || '',
    image_hint: event.image_hint || '',
    featured: String(event.featured),
    featured_rank: String(event.featured_rank || 0),
    seo_title: event.seo_title || '',
    seo_description: event.seo_description || ''
  });
  const [message, setMessage] = useState('');

  async function save() {
    const key = window.prompt('Enter ADMIN_API_KEY');
    if (!key) return;
    const res = await fetch(`/api/admin/events/${event.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
      body: JSON.stringify({
        ...form,
        featured: form.featured === 'true',
        featured_rank: Number(form.featured_rank || 0)
      })
    });
    const data = await res.json();
    setMessage(res.ok ? 'Saved.' : data.error || 'Save failed');
  }

  return (
    <div className="grid gap-4 rounded-[28px] border border-[#eadbcb] bg-white p-6 shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(form).map(([key, value]) => (
          <label key={key} className={key.includes('description') ? 'md:col-span-2 grid gap-2' : 'grid gap-2'}>
            <span className="text-sm text-[#7f5f49]">{key}</span>
            {key.includes('description') ? (
              <textarea value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="min-h-28 rounded-2xl border border-[#eadbcb] px-4 py-3" />
            ) : key === 'featured' ? (
              <select value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="rounded-2xl border border-[#eadbcb] px-4 py-3">
                <option value="false">false</option>
                <option value="true">true</option>
              </select>
            ) : (
              <input value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="rounded-2xl border border-[#eadbcb] px-4 py-3" />
            )}
          </label>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={save} className="rounded-2xl bg-[#23150e] px-5 py-3 text-white">Save changes</button>
        <a href={event.source_url || '#'} target="_blank" rel="noreferrer" className="rounded-2xl border border-[#eadbcb] px-5 py-3 text-sm text-[#7f5f49]">Open source</a>
      </div>
      {message ? <p className="text-sm text-[#7f5f49]">{message}</p> : null}
    </div>
  );
}
