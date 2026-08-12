import Link from "next/link";

import Container from "@/components/ui/Container";
import { plannedFrameworks } from "@/features/landing/data";

/**
 * The two pillars that are scoped but not built.
 *
 * They used to get a full alternating section each, identical in weight to the
 * two that exist — twelve cards, every one of them reading "PLANNED", filling
 * a whole screen immediately after `LiveNow` had said plainly that two labs
 * are live. Equal space was making a claim the words on the same page denied.
 *
 * Here they are named once, with their scope listed as plain text rather than
 * as twelve card-shaped things that look clickable and are not. The pillar
 * pages still exist and still say more; this is a signpost, not a summary.
 */
export default function ComingNext() {
    if (plannedFrameworks.length === 0) return null;

    return (
        <section className="py-16 lg:py-20">
            <Container>
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                    <span className="text-faint">Coming next</span>
                    <span className="h-px flex-1 bg-hairline" />
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {plannedFrameworks.map((framework) => (
                        <div
                            key={framework.id}
                            className="rounded-2xl border border-hairline p-6"
                        >
                            <h3 className="font-display text-xl font-medium text-ink">
                                {framework.titles.join(" ")}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                {framework.description}
                            </p>

                            {framework.items.length > 0 && (
                                <p className="mt-5 text-sm leading-relaxed text-faint">
                                    <span className="font-medium text-muted">
                                        Scope:{" "}
                                    </span>
                                    {framework.items
                                        .map((item) => item.label)
                                        .join(" · ")}
                                </p>
                            )}

                            <Link
                                href={framework.href}
                                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand"
                            >
                                See what is planned
                                <span
                                    aria-hidden
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                >
                                    →
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
