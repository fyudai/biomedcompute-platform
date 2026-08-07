import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader, NumberedList } from "@/components/ui/primitives";
import type { LabOverview } from "@/features/coding-content/types";

interface Props {
    index: number;
    overview?: LabOverview;
}

export default function OverviewCard({ index, overview }: Props) {
    return (
        <ContentSection
            id="overview"
            index={index}
            label="Overview"
            meta={overview ? `${overview.objectives.length} objectives` : undefined}
            lead={overview?.motivation}
            authored={Boolean(overview)}
        >
            {overview && (
                <>
                    <div className="mt-8">
                        <MinorHeader label="What you will be able to do" />
                        <NumberedList items={overview.objectives} />
                    </div>

                    <div className="mt-8">
                        <MinorHeader label="Prerequisites" />
                        <ul className="mt-3 space-y-3">
                            {overview.prerequisites.map((prerequisite) => (
                                <li key={prerequisite.href}>
                                    <Link
                                        href={prerequisite.href}
                                        className="group/link inline-flex items-baseline gap-2 text-sm font-medium text-body transition-colors hover:text-brand"
                                    >
                                        {prerequisite.label}
                                        <span
                                            aria-hidden
                                            className="text-brand opacity-0 transition-all duration-200 group-hover/link:translate-x-1 group-hover/link:opacity-100"
                                        >
                                            →
                                        </span>
                                    </Link>
                                    {prerequisite.description && (
                                        <p className="mt-1 text-sm leading-relaxed text-muted">
                                            {prerequisite.description}
                                        </p>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}
        </ContentSection>
    );
}
