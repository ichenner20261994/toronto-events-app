import { getServiceSupabase } from '@/lib/supabase';
import { fetchEventsFromAnthropic } from '@/lib/crawler';
import type { EventFilters, EventRecord } from '@/lib/types';

export async function listEvents(filters: EventFilters = {}) {
  const supabase = getServiceSupabase();
  let query = supabase
    .from('events')
    .select('*')
    .eq('is_active', true)
    .order('featured_rank', { ascending: false })
    .order('featured', { ascending: false })
    .order('event_date', { ascending: true, nullsFirst: false })
    .order('title', { ascending: true });

  if (filters.q) {
    const safe = filters.q.replace(/,/g, ' ');
    query = query.or(`title.ilike.%${safe}%,description.ilike.%${safe}%,venue.ilike.%${safe}%,neighbourhood.ilike.%${safe}%`);
  }

  if (filters.category && filters.category !== 'all') query = query.eq('category', filters.category);
  if (filters.pricing && filters.pricing !== 'all') query = query.eq('pricing', filters.pricing);
  if (filters.featured) query = query.eq('featured', true);
  if (filters.dateFrom) query = query.gte('event_date', filters.dateFrom);
  if (filters.limit) query = query.limit(filters.limit);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as EventRecord[];
}

export async function getEventBySlug(slug: string) {
  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();
  if (error) throw error;
  return (data ?? null) as EventRecord | null;
}

export async function getEventById(id: string) {
  const supabase = getServiceSupabase();
  const { data, error } = await supabase.from('events').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return (data ?? null) as EventRecord | null;
}

export async function listFeaturedEvents(limit = 6) {
  return listEvents({ featured: true, limit });
}

export async function upsertEvent(payload: Partial<EventRecord> & { title: string; slug: string; date: string; venue: string; category: string; pricing: string; price: string; description: string; city: string }) {
  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from('events')
    .upsert({
      ...payload,
      is_active: payload.is_active ?? true,
      updated_at: new Date().toISOString()
    }, { onConflict: 'slug' })
    .select('*')
    .single();
  if (error) throw error;
  return data as EventRecord;
}

export async function updateEvent(id: string, payload: Partial<EventRecord>) {
  const supabase = getServiceSupabase();
  const { data, error } = await supabase
    .from('events')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return data as EventRecord;
}

export async function refreshEvents() {
  const supabase = getServiceSupabase();
  const incoming = await fetchEventsFromAnthropic();

  const { error: deactivateError } = await supabase.from('events').update({ is_active: false }).eq('is_active', true);
  if (deactivateError) throw deactivateError;

  const payload = incoming.map((event, idx) => ({
    slug: event.slug,
    title: event.title,
    date: event.date,
    time: event.time,
    venue: event.venue,
    category: event.category,
    pricing: event.pricing,
    price: event.price,
    featured: event.featured,
    featured_rank: event.featured ? Math.max(100 - idx, 1) : 0,
    description: event.description,
    source_url: event.source_url,
    source_name: event.source_name,
    image_url: event.image_url,
    image_hint: event.image_hint,
    city: event.city,
    event_date: event.event_date,
    neighbourhood: event.neighbourhood,
    seo_title: event.seo_title,
    seo_description: event.seo_description,
    crawled_at: event.crawled_at,
    is_active: true
  }));

  const { error: insertError } = await supabase.from('events').insert(payload);
  if (insertError) throw insertError;

  await supabase.from('crawl_runs').insert({
    source: 'anthropic_web_search',
    event_count: payload.length,
    status: 'success',
    notes: 'Daily refresh completed'
  });

  return payload.length;
}
