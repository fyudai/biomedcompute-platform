import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import type { UnitConnections } from "@/features/math-content/types";

// §7 — the bridge to the Coding Lab: "how does this mathematics become an
// algorithm?" Each method links its lab where one exists, which is the edge
// that makes the two pillars a graph rather than two lists.
export default function ConnectionsCard({
    index,
    connections,
}: {
    index: number;
    connections?: UnitConnections;
}) {
    return (
        <ContentSection
            id="connections"
            index={index}
            label="Connections to Computation"
            lead={connections?.summary}
            authored={Boolean(connections)}
        >
            {connections && (
                <ul className="mt-8 space-y-4">
                    {connections.methods.map((method) => (
                        <li
                            key={method.name}
                            className="rounded-xl border border-hairline p-5 transition-colors hover:border-brand"
                        >
                            <p className="font-medium text-ink">{method.name}</p>
                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                {method.description}
                            </p>
                            {method.lab && (
                                <Link
                                    href={method.lab.href}
                                    className="group/lab mt-3 inline-flex items-baseline gap-2 text-sm font-medium text-brand"
                                >
                                    {method.lab.label}
                                    <span
                                        aria-hidden
                                        className="transition-transform duration-300 group-hover/lab:translate-x-1"
                                    >
                                        →
                                    </span>
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </ContentSection>
    );
}
