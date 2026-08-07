import type { Metadata } from "next";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import NotFoundBody from "@/components/ui/NotFound";

export const metadata: Metadata = {
    title: "Not Found — BioMedCompute Lab",
    description: "Nothing is served at that address.",
};

/**
 * The 404 for the whole site.
 *
 * Three things were measured to arrive at this shape, none of them guessable
 * from the docs:
 *
 *   1. **It has to be at the root.** A `not-found.tsx` inside the `(site)`
 *      route group never sees an unmatched URL — `/nonexistent` fell through
 *      to Next's stock 404 while the group copy handled only `notFound()`.
 *   2. **It has to carry its own chrome.** A not-found boundary is not wrapped
 *      by `(site)/layout.tsx`, so it renders with no navbar and no footer
 *      unless they are assembled here. That is why this file repeats the shape
 *      of that layout instead of relying on it; anything added there that a
 *      lost reader needs has to be added here too.
 *   3. **`notFound()` alone is not enough.** A `notFound()` thrown from inside
 *      a route renders this page into an *empty* SSR shell — a 404 status, the
 *      right `<title>`, and a body of `<div hidden>` that only fills in once
 *      JavaScript runs. Adding a `(site)` copy changed nothing. What fixes it
 *      is `dynamicParams = false` on the five dynamic routes: an unknown param
 *      then 404s at the routing level, which server-renders this page in full,
 *      exactly as an unmatched URL does.
 *
 * Point 3 is the one that matters most here. With 217 planned lectures and 24
 * planned labs listed in the navigation, this is the site's busiest error
 * path, and a platform that renders everything else without client JavaScript
 * should not make its 404 the exception.
 *
 * No skip link: it exists to let a keyboard user jump the navbar on content
 * pages, and this page is four links long.
 */
export default function NotFound() {
    return (
        <>
            <Navbar />
            <main id="content">
                <NotFoundBody />
            </main>
            <Footer />
        </>
    );
}
