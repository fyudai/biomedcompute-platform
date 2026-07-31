import Link from "next/link";

import Container from "@/components/ui/Container";
import type { FrameworkItem } from "@/features/landing/data";

interface FrameworkSectionProps {
    titles: string[];
    description: string;
    /** The pillar this section describes. */
    href: string;
    items: FrameworkItem[];
    reverse?: boolean;
}

/**
 * An item card. Available items are links into the curriculum; planned ones
 * are inert and say so.
 *
 * Same rule as `TopicTile` on the pillar pages and `LabCard` on the domain
 * pages: a pillar may advertise scope it has not built, but it may not
 * dead-end a visitor on the way there.
 */
function ItemCard({ item }: { item: FrameworkItem }) {
    if (item.status !== "available") {
        return (
            <div className="rounded-2xl border p-5">
                <h3 className="font-display font-semibold text-muted">
                    {item.label}
                </h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                    Planned
                </p>
            </div>
        );
    }

    return (
        <Link
            href={item.href}
            className="group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand-soft/40 hover:shadow-md hover:shadow-brand/5"
        >
            {/* Accent bar that fills in on hover */}
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

            <div className="flex items-start justify-between gap-3">
                <h3 className="font-display font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                    {item.label}
                </h3>
                <span
                    aria-hidden
                    className="text-brand opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                >
                    →
                </span>
            </div>

            {item.meta && (
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] tabular-nums text-faint">
                    {item.meta}
                </p>
            )}
        </Link>
    );
}

export default function FrameworkSection({
    titles,
    description,
    href,
    items,
    reverse = false,
}: FrameworkSectionProps) {
    return (
        <section className="py-16 lg:py-24">
            <Container>
                {/* Fractions, not percentages: `[60%_40%]` plus `gap-12` is
                    100% + 48px, which pushed every one of these sections 16px
                    past the viewport and put a horizontal scrollbar on the
                    landing page. `fr` divides what is left after the gap. */}
                <div
                    className={`grid gap-8 md:gap-12 ${reverse ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"} ${reverse ? "md:grid-flow-col-dense" : ""}`}
                >
                    {/* TEXT BLOCK */}
                    <div
                        className={`md:sticky md:top-24 md:h-fit ${reverse ? "md:col-start-2" : ""}`}
                    >
                        <h2 className="font-display text-3xl/11 font-medium tracking-tight sm:text-4xl/13">
                            {titles.map((title, index) => (
                                <span key={`${index}-${title}`} className="block">
                                    {title}
                                </span>
                            ))}
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-muted">
                            {description}
                        </p>

                        {/* The section names a pillar; it should also be the
                            way in. Previously nothing here was clickable. */}
                        <Link
                            href={href}
                            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand"
                        >
                            Explore the framework
                            <span
                                aria-hidden
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </Link>
                    </div>

                    {/* CARDS */}
                    <div
                        className={`grid gap-4 sm:grid-cols-2 ${reverse ? "md:col-start-1" : ""}`}
                    >
                        {items.map((item) => (
                            <ItemCard key={item.href} item={item} />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
