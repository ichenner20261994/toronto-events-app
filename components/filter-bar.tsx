import Link from 'next/link';

type FilterItem = {
  label: string;
  value: string;
  key?: 'category' | 'pricing' | 'featured';
};

const categories: FilterItem[] = [
  { label: 'All', value: 'all', key: 'category' },
  { label: 'Food & Drink', value: 'Food & Drink', key: 'category' },
  { label: 'Music & Concerts', value: 'Music & Concerts', key: 'category' },
  { label: 'Arts & Culture', value: 'Arts & Culture', key: 'category' },
  { label: 'Sports & Outdoors', value: 'Sports & Outdoors', key: 'category' },
  { label: 'Family & Kids', value: 'Family & Kids', key: 'category' },
  { label: 'Featured', value: 'featured', key: 'featured' },
  { label: 'Free', value: 'free', key: 'pricing' },
  { label: 'Paid', value: 'paid', key: 'pricing' }
];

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
          key === 'pricing'
            ? selectedPricing === item.value
            : key === 'featured'
              ? selectedFeatured === item.value
              : selectedCategory === item.value;

        const params = new URLSearchParams();
        if (q) params.set('q', q);
        params.set('category', selectedCategory);
        params.set('pricing', selectedPricing);
        params.set('featured', selectedFeatured);

        if (key === 'pricing') {
          params.set('pricing', item.value);
        } else if (key === 'featured') {
          params.set('featured', item.value);
        } else {
          params.set('category', item.value);
        }

        return (
          <Link
            key={`${key}-${item.value}`}
            href={`/?${params.toString()}`}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              active
                ? 'border-[#23150e] bg-[#23150e] text-white'
                : 'border-[#eadbcb] bg-white text-[#7f5f49] hover:border-[#23150e] hover:text-[#23150e]'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
