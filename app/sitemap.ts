import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";
import { allRoutes, type RouteKind } from "@/features/navigation/routes";

/**
 * The sitemap is generated from the content registries, not maintained by
 * hand — `allRoutes()` reads the same `*Params()` functions that
 * `generateStaticParams()` does, so a lab that flips to `status: "available"`
 * appears here in the same commit that makes it routable, and a planned one
 * never does.
 *
 * No `lastModified`: nothing tracks per-page authoring dates, and stamping
 * `new Date()` would tell crawlers every page changed on every deploy — worse
 * than saying nothing. Add it here if the content model ever grows a real
 * `updated` field.
 *
 * No `changeFrequency` either; it is advisory at best and crawlers derive the
 * real answer from observed change.
 */
const PRIORITY: Record<RouteKind, number> = {
    home: 1,
    pillar: 0.9,
    category: 0.8,
    domain: 0.8,
    unit: 0.7,
    lecture: 0.6,
    lab: 0.7,
    page: 0.5,
};

export default function sitemap(): MetadataRoute.Sitemap {
    return allRoutes().map((route) => ({
        url: absoluteUrl(route.path),
        priority: PRIORITY[route.kind],
    }));
}
