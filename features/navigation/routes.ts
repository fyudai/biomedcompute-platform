import {
    categoryParams,
    lectureParams,
    unitParams,
} from "@/features/math-content/registry";
import { domainParams, labParams } from "@/features/coding-content/registry";
import { CTA_ROUTES } from "./route";

/**
 * Every URL this site actually serves, derived from the two content
 * registries — the same functions `generateStaticParams()` uses, so the list
 * cannot drift from what gets prerendered.
 *
 * Two consumers:
 *   - `app/sitemap.ts`, which turns it into absolute URLs.
 *   - `tests/content.test.ts`, which uses it as the set of link targets an
 *     authored `href` is allowed to point at.
 *
 * It is kept out of `./route.ts` on purpose: that file is a leaf of constants
 * imported by the navbar and the footer, and it should not pull the whole
 * content registry into every page that needs a nav link.
 */

export type RouteKind =
    | "home"
    | "page"
    | "pillar"
    | "category"
    | "unit"
    | "lecture"
    | "domain"
    | "lab";

export interface SiteRoute {
    path: string;
    kind: RouteKind;
}

const STATIC_ROUTES: SiteRoute[] = [
    { path: "/", kind: "home" },
    { path: "/about", kind: "page" },
    { path: CTA_ROUTES.mathClass, kind: "pillar" },
    { path: CTA_ROUTES.codingLabs, kind: "pillar" },
    { path: CTA_ROUTES.researchApplications, kind: "pillar" },
    { path: CTA_ROUTES.journalClub, kind: "pillar" },
];

/**
 * The URL shapes of the four dynamic route families. This is the authority
 * for them: the per-category and per-domain data files derive their `href`
 * fields from the same shapes, and `tests/content.test.ts` asserts the two
 * agree rather than trusting that they do.
 */
export const mathCategoryPath = (category: string) => `/math-class/${category}`;
export const mathUnitPath = (category: string, unit: string) =>
    `/math-class/${category}/${unit}`;
/**
 * `withLectureRoutes` derives lecture hrefs by extending the unit's rather
 * than from this shape, so that it does not have to import this module (which
 * reads both registries). `tests/content.test.ts` asserts the two agree.
 */
export const mathLecturePath = (
    category: string,
    unit: string,
    lecture: string,
) => `/math-class/${category}/${unit}/${lecture}`;
export const codingDomainPath = (domain: string) => `/coding-labs/${domain}`;
export const codingLabPath = (domain: string, lab: string) =>
    `/coding-labs/${domain}/${lab}`;

export function allRoutes(): SiteRoute[] {
    return [
        ...STATIC_ROUTES,
        ...categoryParams().map(({ category }) => ({
            path: mathCategoryPath(category),
            kind: "category" as const,
        })),
        ...unitParams().map(({ category, unit }) => ({
            path: mathUnitPath(category, unit),
            kind: "unit" as const,
        })),
        ...lectureParams().map(({ category, unit, lecture }) => ({
            path: mathLecturePath(category, unit, lecture),
            kind: "lecture" as const,
        })),
        ...domainParams().map(({ domain }) => ({
            path: codingDomainPath(domain),
            kind: "domain" as const,
        })),
        ...labParams().map(({ domain, lab }) => ({
            path: codingLabPath(domain, lab),
            kind: "lab" as const,
        })),
    ];
}
