/** Canonical origin for metadata, social previews, the sitemap, and the feed. */
export const SITE_URL = (process.env.SITE_URL?.trim() || 'http://localhost:3000').replace(/\/+$/, '')
