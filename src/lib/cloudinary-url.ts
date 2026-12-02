export function isCloudinaryUrl(url: string | null | undefined): boolean {
  return Boolean(url && /res\.cloudinary\.com|\.cloudinary\.com/.test(url));
}

/**
 * Rewrites a Cloudinary delivery URL to request a specific width with automatic
 * format and quality. Pure string helper — safe to import from Client Components.
 */
export function cloudinaryUrl(url: string | null | undefined, width: number): string {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('/upload/')) return url;
  if (!isCloudinaryUrl(url)) return url;
  if (/\/upload\/[^/]*[fqwc]_/.test(url)) return url;
  return url.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

