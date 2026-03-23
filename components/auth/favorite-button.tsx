'use client';

import { useEffect, useState } from 'react';
import { getBrowserSupabase } from '@/lib/supabase';

export function FavoriteButton({ eventId }: { eventId: string }) {
  const [loading, setLoading] = useState(true);
  const [isFav, setIsFav] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);

  useEffect(() => {
    const run = async () => {
      const supabase = getBrowserSupabase();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        setNeedsLogin(true);
        setLoading(false);
        return;
      }
      const { data } = await supabase.from('user_favorites').select('id').eq('event_id', eventId).maybeSingle();
      setIsFav(Boolean(data));
      setLoading(false);
    };
    run();
  }, [eventId]);

  async function toggle() {
    const supabase = getBrowserSupabase();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setNeedsLogin(true);
      return;
    }
    setLoading(true);
    if (isFav) {
      await supabase.from('user_favorites').delete().eq('event_id', eventId).eq('user_id', auth.user.id);
      setIsFav(false);
    } else {
      await supabase.from('user_favorites').insert({ event_id: eventId, user_id: auth.user.id });
      setIsFav(true);
    }
    setNeedsLogin(false);
    setLoading(false);
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button onClick={toggle} disabled={loading} className="rounded-full border border-[#eadbcb] px-3 py-1.5 text-sm text-[#7f5f49] hover:border-[#23150e] hover:text-[#23150e]">
        {loading ? '…' : isFav ? '♥ Saved' : '♡ Save'}
      </button>
      {needsLogin ? <a href="/login" className="text-xs text-[#a85b14]">Log in to save</a> : null}
    </div>
  );
}
