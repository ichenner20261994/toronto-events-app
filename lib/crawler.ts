import { slugify } from '@/lib/utils';
import type { EventRecord } from '@/lib/types';

const MODEL = 'claude-sonnet-4-20250514';

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

function todayLabels() {
  const now = new Date();
  return {
    iso: now.toISOString().slice(0, 10),
    long: new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: 'long', day: 'numeric' }).format(now)
  };
}

function normalize(records: any[]): EventRecord[] {
  const crawledAt = new Date().toISOString();
  return records.map((event, index) => {
    const baseSlug = slugify(event.title || `event-${index + 1}`);
    const eventDate = event.event_date || null;
    return {
      id: crypto.randomUUID(),
      slug: `${baseSlug}-${eventDate ?? 'tba'}`,
      title: event.title,
      date: event.date,
      time: event.time ?? null,
      venue: event.venue,
      category: event.category,
      pricing: event.pricing,
      price: event.price,
      featured: Boolean(event.featured),
      featured_rank: event.featured ? Math.max(100 - index, 1) : 0,
      description: event.description,
      source_url: event.source_url ?? null,
      source_name: event.source_name ?? null,
      image_url: event.image_url ?? null,
      image_hint: event.image_hint ?? event.title,
      city: event.city ?? 'Toronto',
      event_date: eventDate,
      neighbourhood: event.neighbourhood ?? null,
      seo_title: event.seo_title ?? `${event.title} in Toronto`,
      seo_description: event.seo_description ?? event.description,
      crawled_at: crawledAt,
      is_active: true
    };
  });
}

export async function fetchEventsFromAnthropic() {
  const { long, iso } = todayLabels();
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': requireEnv('ANTHROPIC_API_KEY'),
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 5000,
      tools: [{ type: 'web_search_20250305', name: 'web_search' }],
      system: `You are the editorial crawler for a Toronto events product. Today is ${long}. Search the web for real upcoming Toronto events after today. Return only a JSON array. Every item must include title, date, event_date, time, venue, neighbourhood, category, pricing, price, featured, description, source_url, source_name, image_url, image_hint, city, seo_title, seo_description. Use official sources whenever possible.`,
      messages: [{ role: 'user', content: `Find at least 24 real Toronto events after ${iso}. Mix food, music, arts, sports, and family. Return only JSON.` }]
    })
  });

  if (!response.ok) throw new Error(`Anthropic request failed: ${response.status} ${await response.text()}`);
  const data = await response.json();
  const text = (data.content || []).filter((item: any) => item.type === 'text').map((item: any) => item.text).join('');
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) throw new Error('No JSON array found in Anthropic response');
  const parsed = JSON.parse(match[0]);
  if (!Array.isArray(parsed)) throw new Error('Anthropic response was not an array');
  return normalize(parsed);
}
