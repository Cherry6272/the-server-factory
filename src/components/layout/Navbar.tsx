import { getCategoryTree } from '@/lib/categories';
import { NavbarClient } from './NavbarClient';

/**
 * Intentionally avoids calling server-side `auth()` (which reads `cookies()`).
 * Keeping RootLayout cookie-free lets Next.js statically cache and edge-ISR
 * every public storefront route (/, /about, /category/[slug], /product/[slug]).
 * User session state is hydrated asynchronously in NavbarClient via /api/auth/session.
 */
export async function Navbar() {
  const tree = await getCategoryTree();
  return <NavbarClient roots={tree} />;
}
