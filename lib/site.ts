/**
 * The site's public origin.
 *
 * Sitemap entries and `metadataBase` need absolute URLs, and nothing else in
 * the app does — every internal link is a root-relative path resolved by the
 * registries. So the origin is a single deploy-time value rather than
 * something threaded through the content model.
 *
 * Resolution order:
 *   1. `NEXT_PUBLIC_SITE_URL` — set this in the deploy environment.
 *   2. Vercel's production domain, when building there.
 *   3. localhost, so a local `next build` produces something obviously local
 *      rather than a sitemap that quietly claims the wrong domain.
 */
const FALLBACK = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK);

/**
 * How the platform describes its own maturity, in one place.
 *
 * The hero, the math class hero, every pillar page, and the footer all carry
 * this badge, and they had drifted into three different sentences saying the
 * same thing.
 */
export const DEVELOPMENT_STATUS = "In active development";

/** Root-relative path → absolute URL, without doubling the slash. */
export function absoluteUrl(path: string): string {
    return new URL(path, SITE_URL).href;
}
