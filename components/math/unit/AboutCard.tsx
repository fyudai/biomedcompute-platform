import Link from "next/link";
import ResourceLink from "./ResourceLink";
import { Eyebrow, panelClass } from "@/components/ui/Card";
import CardEyebrow from "@/components/ui/CardEyebrow";
import NumberedRow from "@/components/ui/NumberedRow";
import { nextLearningPaths } from "@/features/math-content/links";
import type { MathResources } from "@/features/math-content/types";

// A CardEyebrow whose label is an in-page jump link.
function linkedLabel(label: string, href: string) {
    return (
        <a href={href} className="transition-colors hover:text-brand">
            {label}
        </a>
    );
}

export default function AboutCard({
    objective,
    chapters,
    resources,
}: {
    objective: string;
    chapters: { title: string; id: string }[];
    resources?: MathResources;
}) {
    const materials = [
        ...(resources?.reading ?? []),
        ...(resources?.notes ?? []),
    ];

    return (
        <div className={panelClass}>
            <Eyebrow>About this unit</Eyebrow>

            {/* Objective — lead paragraph */}
            <p className="mt-4 text-lg leading-relaxed text-body">
                {objective}
            </p>

            {/* Chapters */}
            <div className="mt-8">
                <CardEyebrow left={`${String(chapters.length).padStart(2, "0")} Chapters`} />
                <ul className="mt-2 divide-y divide-hairline">
                    {chapters.map((chapter, index) => (
                        <NumberedRow
                            key={chapter.id}
                            index={index}
                            href={`#${chapter.id}`}
                            arrow="down"
                        >
                            {chapter.title}
                        </NumberedRow>
                    ))}
                </ul>
            </div>

            {/* Supporting Materials */}
            <div className="mt-8">
                <CardEyebrow left={linkedLabel("Supporting Materials", "#supporting-materials")} />
                <ul className="mt-3 space-y-2 text-sm">
                    {materials.length ? (
                        materials.map((resource) => (
                            <li key={resource.href}>
                                <ResourceLink {...resource} />
                            </li>
                        ))
                    ) : (
                        <li className="text-muted">Coming soon</li>
                    )}
                </ul>
            </div>

            {/* Next Learning Path */}
            <div className="mt-8">
                <CardEyebrow left={linkedLabel("Next Learning Path", "#next-learning-path")} />
                <ul className="mt-3 space-y-2 text-sm">
                    {nextLearningPaths.map((path) => (
                        <li key={path.href}>
                            <Link
                                href={path.href}
                                className="text-body transition-colors hover:text-brand"
                            >
                                {path.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
