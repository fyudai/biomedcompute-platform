import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader } from "@/components/ui/primitives";
import { nextLearningPaths } from "@/features/math-content/links";
import type { MathLink, UnitNextPaths } from "@/features/math-content/types";

function LinkGrid({ links }: { links: MathLink[] }) {
    return (
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="group/path relative flex flex-col overflow-hidden rounded-xl border border-hairline p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-md hover:shadow-brand/5"
                >
                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover/path:scale-x-100" />

                    <div className="flex items-center justify-between gap-2">
                        <p className="font-display font-semibold text-ink transition-colors duration-300 group-hover/path:text-brand">
                            {link.label}
                        </p>
                        <span
                            aria-hidden
                            className="text-brand transition-transform duration-300 group-hover/path:translate-x-1"
                        >
                            →
                        </span>
                    </div>
                    {link.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                            {link.description}
                        </p>
                    )}
                </Link>
            ))}
        </div>
    );
}

/**
 * §11 — where to go next.
 *
 * The two pillar-level paths render on every unit, as they always have. What
 * is new is everything above them: the specific labs, units, and applications
 * this topic actually leads to. Before that, all 17 units ended in the same
 * two links, which told a reader nothing about where *this* unit sits in the
 * curriculum.
 */
export default function NextPathsCard({
    index,
    nextPaths,
}: {
    index: number;
    nextPaths?: UnitNextPaths;
}) {
    return (
        <ContentSection
            id="next-paths"
            index={index}
            label="Next Learning Paths"
        >
            {nextPaths?.codingLabs && nextPaths.codingLabs.length > 0 && (
                <div className="mt-6">
                    <MinorHeader label="Implement it" />
                    <LinkGrid links={nextPaths.codingLabs} />
                </div>
            )}

            {nextPaths?.relatedUnits && nextPaths.relatedUnits.length > 0 && (
                <div className="mt-8">
                    <MinorHeader label="Related mathematics" />
                    <LinkGrid links={nextPaths.relatedUnits} />
                </div>
            )}

            {nextPaths?.applications && nextPaths.applications.length > 0 && (
                <div className="mt-8">
                    <MinorHeader label="See it applied" />
                    <LinkGrid links={nextPaths.applications} />
                </div>
            )}

            <div className="mt-8">
                <MinorHeader label="Across the platform" />
                <LinkGrid links={nextLearningPaths} />
            </div>
        </ContentSection>
    );
}
