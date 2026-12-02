import { revalidatePath, revalidateTag } from 'next/cache';

export const CACHE_TAGS = {
  categories: 'categories',
  products: 'products',
  landing: 'landing',
} as const;

export function revalidateCategories() {
  revalidateTag(CACHE_TAGS.categories);
  revalidatePath('/', 'layout');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/product/[slug]', 'page');
}

export function revalidateProducts() {
  revalidateTag(CACHE_TAGS.products);
  revalidatePath('/');
  revalidatePath('/category/[slug]', 'page');
  revalidatePath('/product/[slug]', 'page');
}

export function revalidateLanding() {
  revalidateTag(CACHE_TAGS.landing);
  revalidatePath('/');
}

