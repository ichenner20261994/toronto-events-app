import Link from 'next/link';

const categories = [
  { label: 'All', value: 'all' },
  { label: 'Food & Drink', value: 'Food & Drink' },
  { label: 'Music & Concerts', value: 'Music & Concerts' },
  { label: 'Arts & Culture', value: 'Arts & Culture' },
  { label: 'Sports & Outdoors', value: 'Sports & Outdoors' },
  { label: 'Family & Kids', value: 'Family & Kids' },
  { label: 'Featured', value: 'featured', key: 'featured' },
  { label: 'Free', value: 'free', key: 'pricing' },
  { label: 'Paid', value: 'paid', key: 'pricing' }
] as const;

export function FilterBar({
  selectedCategory = 'all',
  selectedPricing = 'all',
  selectedFeatured = 'all',
  q = ''
}: {
  selectedCategory?: string;
  selectedPricing?: string;
  selectedFeatured?: string;
  q?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {categories.map((item) => {
        const key = item.key ?? 'category';
        const active =
          key === 'pricing' ? selectedPricing === item.value : key === 'featured' ? selectedFeatured === item.value : selectedCategory === item.value;
        const params = new URLSearchParams();
        if (q) params.set('q', q);
        params.set('category', selectedCategory);
        params.set('pricing', selectedPricing);
        params.set('featured', selectedFeatured);
        if (key === 'pricing') params.set('pricing', item.value);
        else if (key === 'featured') params.set('featured', item.value);
        else params.set('category', item.value);

        return (
          <Link
            key={`${key}-${item.value}`}
            href={`/?${params.toString()}`}
            className={`rounded-full border px-4 py-2 text-sm transition ${active ? 'border-[#23150e] bg-[#23150e] text-white' : 'border-[#eadbcb] bg-white text-[#7f5f49] hover:border-[#23150e] hover:text-[#23150e]'}`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
