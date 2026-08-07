import Link from "next/link";

import PageSection from "@/components/ui/PageSection";
import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";

/**
 * The 404 body, without chrome — see `app/not-found.tsx` for why that is
 * separate.
 *
 * Written for the 404 this site actually produces. Most of the curriculum is
 * *declared* before it is published: 217 lectures and 24 labs are listed in
 * the navigation with `status: "planned"`, and their routes deliberately do
 * not resolve. So the likeliest visitor here did not mistype anything — they
 * edited a URL, followed a stale link, or guessed at the address of something
 * that is real but not written yet. Telling them "page not found" and nothing
 * else would be accurate and useless.
 *
 * Hence the second paragraph, and hence linking the four frameworks rather
 * than only the home page: from a framework's own pages, what exists and what
 * is planned is visible at a glance.
 */

const DESTINATIONS = [
    {
        label: CTA_LABELS.mathClass,
        href: CTA_ROUTES.mathClass,
        description:
            "Three categories, 17 units. Each unit lists its lectures, and marks the ones that are published.",
    },
    {
        label: CTA_LABELS.codingLabs,
        href: CTA_ROUTES.codingLabs,
        description:
            "Six domains of computational methods, implemented from scratch and runnable in the browser.",
    },
    {
        label: CTA_LABELS.researchApplications,
        href: CTA_ROUTES.researchApplications,
        description:
            "Where these methods are used in biomedical research.",
    },
    {
        label: CTA_LABELS.journalClub,
        href: CTA_ROUTES.journalClub,
        description: "Readings and method reviews from the current literature.",
    },
];

export default function NotFound() {
    return (
        <PageSection>
            <div className="max-w-3xl">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                    404
                </span>

                <h1 className="mt-3 font-display text-3xl sm:text-4xl">
                    This page isn&rsquo;t here
                </h1>

                <p className="mt-5 text-lg leading-relaxed text-body">
                    Nothing is served at that address.
                </p>

                <p className="mt-4 leading-relaxed text-muted">
                    It may not be a mistake on your part. Much of the curriculum
                    is listed before it is written — planned units, lectures,
                    and labs appear in the navigation so the whole shape of the
                    platform is visible, but their pages deliberately do not
                    resolve until there is something on them. If you followed a
                    link to a specific lecture or lab, it is likely one of
                    those.
                </p>
            </div>

            <div className="mt-12">
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                    <span>Start from a framework</span>
                    <span className="h-px flex-1 bg-hairline" />
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {DESTINATIONS.map((destination) => (
                        <Link
                            key={destination.href}
                            href={destination.href}
                            className="group/dest relative flex flex-col overflow-hidden rounded-xl border border-hairline p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-md hover:shadow-brand/5"
                        >
                            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover/dest:scale-x-100" />

                            <div className="flex items-center justify-between gap-2">
                                <p className="font-display font-semibold text-ink transition-colors duration-300 group-hover/dest:text-brand">
                                    {destination.label}
                                </p>
                                <span
                                    aria-hidden
                                    className="text-brand transition-transform duration-300 group-hover/dest:translate-x-1"
                                >
                                    →
                                </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-muted">
                                {destination.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </PageSection>
    );
}
