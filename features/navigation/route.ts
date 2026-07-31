export const CTA_ROUTES = {
    mathClass: "/math-class",
    codingLabs: "/coding-labs",
    researchApplications: "/research-applications",
    journalClub: "/journal-club",
};

/**
 * Short names for the four frameworks — what the navbar calls them, and what
 * a breadcrumb's first crumb says. The pillars carry longer formal titles
 * (`eyebrow` in features/pillars/data.ts); those do not fit a crumb.
 */
export const CTA_LABELS = {
    mathClass: "Math Class",
    codingLabs: "Coding Labs",
    researchApplications: "Research",
    journalClub: "Journal Club",
};

/**
 * Whether `href` is the section the reader is currently in.
 *
 * Shared by the desktop nav row and the mobile menu so the two cannot
 * disagree about what "current" means. Home is exact — every path starts with
 * "/" — and everything else matches its whole subtree, so a lab three levels
 * down still lights up "Coding Labs".
 */
export function isActivePath(pathname: string, href: string): boolean {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
}