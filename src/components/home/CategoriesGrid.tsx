import Link from 'next/link';
import Image from 'next/image';
import { CATEGORY_LABELS, type ProductCategory } from '@/core/catalog';

// Home page shows only the first 4 categories (no shorts) with photo tiles.
// Labels come from the single CATEGORIES source; `image` is a square cover.
// NB: polo currently reuses a t-shirt shot — no real polo photo yet.
const homeCategories: { id: ProductCategory; image: string }[] = [
  { id: 'jackets', image: '/images/categories/jackets.webp' },
  { id: 'pants', image: '/images/categories/pants.webp' },
  { id: 'tshirts', image: '/images/categories/tshirts.webp' },
  { id: 'polo', image: '/images/categories/polo.webp' },
];

export default function CategoriesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
      <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900">
        Категории
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {homeCategories.map((cat) => (
          <Link
            key={cat.id}
            href={`/catalog?category=${cat.id}`}
            data-testid="category-card"
            className="group relative aspect-square overflow-hidden rounded-lg transition-transform duration-200 hover:scale-[1.02]"
          >
            <Image
              src={cat.image}
              alt={CATEGORY_LABELS[cat.id]}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-4 text-lg font-semibold text-white">
              {CATEGORY_LABELS[cat.id]}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
