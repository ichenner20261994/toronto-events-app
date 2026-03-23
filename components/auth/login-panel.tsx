'use client';

import { useState } from 'react';
import { getBrowserSupabase } from '@/lib/supabase';

export function LoginPanel() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getBrowserSupabase();
    const redirectTo = `${window.location.origin}/login`;
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
    setMessage(error ? error.message : 'Magic link sent. Check your inbox.');
  }

  async function signOut() {
    const supabase = getBrowserSupabase();
    await supabase.auth.signOut();
    setMessage('Signed out.');
  }

  return (
    <div className="grid gap-6 rounded-[28px] border border-[#eadbcb] bg-white p-6 shadow-[0_18px_40px_rgba(117,76,36,0.08)]">
      <div>
        <p className="text-sm text-[#a85b14]">User login</p>
        <h1 className="text-3xl font-semibold text-[#23150e]">Sign in with magic link</h1>
      </div>
      <form onSubmit={onSubmit} className="grid gap-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" className="rounded-2xl border border-[#eadbcb] px-4 py-3" />
        <button className="rounded-2xl bg-[#23150e] px-5 py-3 text-white">Send magic link</button>
      </form>
      <button onClick={signOut} className="w-fit rounded-2xl border border-[#eadbcb] px-4 py-2 text-sm text-[#7f5f49]">Sign out</button>
      {message ? <p className="text-sm text-[#7f5f49]">{message}</p> : null}
    </div>
  );
}
