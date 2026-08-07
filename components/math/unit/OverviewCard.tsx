import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader, NumberedList } from "@/components/ui/primitives";
import type { UnitOverview } from "@/features/math-content/types";

// §1 — what the unit is about, what you should be able to do after it, and
// what you are assumed to know already.
export default function OverviewCard({
    index,
    objective,
    overview,
}: {
    index: number;
    /** Always present on a unit; the lead even when nothing else is authored. */
    objective: string;
    overview?: UnitOverview;
}) {
    return (
        <ContentSection
            id="overview"
            index={index}
            label="Overview"
            lead={objective}
            authored={Boolean(overview)}
        >
            {overview && (
                <>
                    <p className="mt-6 leading-relaxed text-body">
                        {overview.motivation}
                    </p>

                    <div className="mt-8">
                        <MinorHeader
                            label="Learning objectives"
                            trailing={`${overview.objectives.length}`}
                        />
                        <NumberedList items={overview.objectives} />
                    </div>

                    {overview.prerequisites && overview.prerequisites.length > 0 && (
                        <div className="mt-8">
                            <MinorHeader label="Assumed background" />
                            <ul className="mt-3 space-y-2">
                                {overview.prerequisites.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-body transition hover:text-brand"
                                        >
                                            {link.label}
                                        </Link>
                                        {link.description && (
                                            <p className="mt-0.5 text-sm leading-relaxed text-muted">
                                                {link.description}
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </>
            )}
        </ContentSection>
    );
}
