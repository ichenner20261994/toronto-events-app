'use client';

import { useState } from 'react';

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    setMessage(data.message || (res.ok ? 'Subscribed' : 'Something went wrong'));
    if (res.ok) setEmail('');
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-3 ${compact ? '' : 'rounded-[28px] border border-[#eadbcb] bg-white p-6'}`}>
      {!compact ? <div><p className="text-sm text-[#a85b14]">Weekly newsletter</p><h2 className="text-2xl font-semibold text-[#23150e]">Get the best Toronto picks by email</h2></div> : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email address" className="w-full rounded-2xl border border-[#eadbcb] px-4 py-3" />
        <button className="rounded-2xl bg-[#23150e] px-5 py-3 text-white">Subscribe</button>
      </div>
      {message ? <p className="text-sm text-[#7f5f49]">{message}</p> : null}
    </form>
  );
}
