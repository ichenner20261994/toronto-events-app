export type EventCategory =
  | 'Food & Drink'
  | 'Music & Concerts'
  | 'Arts & Culture'
  | 'Sports & Outdoors'
  | 'Family & Kids';

export type PricingType = 'free' | 'paid';

export type EventRecord = {
  id: string;
  slug: string;
  title: string;
  date: string;
  time: string | null;
  venue: string;
  category: EventCategory;
  pricing: PricingType;
  price: string;
  featured: boolean;
  featured_rank: number;
  description: string;
  source_url: string | null;
  source_name: string | null;
  image_url: string | null;
  image_hint: string | null;
  city: string;
  event_date: string | null;
  neighbourhood: string | null;
  seo_title: string | null;
  seo_description: string | null;
  crawled_at: string;
  is_active: boolean;
  updated_at?: string;
};

export type EventFilters = {
  q?: string;
  category?: string;
  pricing?: string;
  featured?: boolean;
  limit?: number;
  dateFrom?: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  city: string;
  is_active: boolean;
  created_at: string;
};
