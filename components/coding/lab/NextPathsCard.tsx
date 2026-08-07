import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader } from "@/components/ui/primitives";
import type { LabLink, LabNextPaths } from "@/features/coding-content/types";

interface Props {
    index: number;
    nextPaths?: LabNextPaths;
}

function PathGroup({ title, links }: { title: string; links: LabLink[] }) {
    if (!links.length) return null;

    return (
        <div>
            <MinorHeader label={title} />
            <div className="mt-3 space-y-3">
                {links.map((link) => (
                    <Link
                        key={`${link.label}-${link.href}`}
                        href={link.href}
                        className="group/link relative flex flex-col overflow-hidden rounded-xl border border-hairline p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-md hover:shadow-brand/5"
                    >
                        <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover/link:scale-x-100" />
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-ink transition-colors duration-300 group-hover/link:text-brand">
                                {link.label}
                            </p>
                            <span
                                aria-hidden
                                className="text-brand transition-transform duration-300 group-hover/link:translate-x-1"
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
        </div>
    );
}

// Section 11 — the links that turn individual labs into a knowledge graph.
export default function NextPathsCard({ index, nextPaths }: Props) {
    return (
        <ContentSection
            id="next-paths"
            index={index}
            label="Next Learning Paths"
            authored={Boolean(nextPaths)}
        >
            {nextPaths && (
                <div className="mt-6 grid gap-8 lg:grid-cols-3">
                    <PathGroup title="Math Class" links={nextPaths.mathClass} />
                    <PathGroup title="Coding Labs" links={nextPaths.codingLabs} />
                    <PathGroup
                        title="Research Applications"
                        links={nextPaths.researchApplications}
                    />
                </div>
            )}
        </ContentSection>
    );
}
