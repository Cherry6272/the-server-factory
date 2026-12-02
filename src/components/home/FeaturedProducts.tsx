import Link from 'next/link';
import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { CACHE_TAGS } from '@/lib/cache';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight } from 'lucide-react';

const getFeaturedProducts = unstable_cache(
  async (limit: number) => {
    const rows = await prisma.product
      .findMany({
        where: { isActive: true, isFeatured: true },
        take: limit,
        select: {
          id: true,
          slug: true,
          name: true,
          brand: true,
          basePrice: true,
          shortDesc: true,
          images: { take: 1, orderBy: { sortOrder: 'asc' }, select: { url: true, alt: true } },
          category: { select: { name: true, slug: true } },
        },
        orderBy: { createdAt: 'desc' },
      })
      .catch(() => []);
    return rows.map((p) => ({ ...p, basePrice: Number(p.basePrice) }));
  },
  ['featured-products'],
  { tags: [CACHE_TAGS.products], revalidate: 300 }
);

export async function FeaturedProducts({ heading, limit = 8 }: { heading?: string; limit?: number }) {
  const products = await getFeaturedProducts(limit);

  if (!products.length) return null;

  return (
    <section className="container-page section-y">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:mb-8 md:mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-techgreen-600 dark:text-techgreen-400">
            Enterprise Ready
          </span>
          <h2 className="heading-section font-display font-bold mt-1 text-ink dark:text-white">
            {heading ?? 'Featured '}<span className="text-brand">Hardware</span>
          </h2>
        </div>
        <Link href="/category/servers" className="text-xs sm:text-sm font-semibold text-brand hover:underline inline-flex items-center gap-1">
          Explore full catalogue <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid gap-4 xs:grid-cols-2 sm:gap-5 lg:grid-cols-3 md:gap-6 xl:grid-cols-4 3xl:grid-cols-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
