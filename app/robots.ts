import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * Everything on the site is public, prerendered content meant to be found.
 * The one exclusion is the vendored Pyodide build under `/pyodide/` — ~12 MB
 * of wasm and a zipped stdlib that is not ours, is not content, and has no
 * business in a crawl budget.
 */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: "/pyodide/",
        },
        sitemap: absoluteUrl("/sitemap.xml"),
    };
}
