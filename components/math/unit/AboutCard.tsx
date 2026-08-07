import Link from "next/link";
import ResourceLink from "@/components/ui/ResourceLink";
import { nextLearningPaths } from "@/features/math-content/links";
import type { MathResources } from "@/features/math-content/types";

interface Props {
    objective: string;
    chapters: {
        title: string;
        id: string;
    }[];
    resources?: MathResources;
}

// Small uppercase section header with a trailing hairline rule.
function SectionHeader({
    label,
    href,
}: {
    label: string;
    href?: string;
}) {
    const text = href ? (
        <a href={href} className="transition-colors hover:text-brand">
            {label}
        </a>
    ) : (
        label
    );
    return (
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
            <span className="tabular-nums">{text}</span>
            <span className="h-px flex-1 bg-hairline" />
        </div>
    );
}

export default function AboutCard({
    objective,
    chapters,
    resources,
}: Props) {
    const materials = [
        ...(resources?.reading ?? []),
        ...(resources?.notes ?? []),
    ];

    return (
        <div className="rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8">
            {/* Eyebrow */}
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                About this unit
            </span>

            {/* Objective — lead paragraph */}
            <p className="mt-4 text-lg leading-relaxed text-body">
                {objective}
            </p>

            {/* Chapters */}
            <div className="mt-8">
                <SectionHeader label={`${String(chapters.length).padStart(2, "0")} Chapters`} />
                <ul className="mt-2 divide-y divide-hairline">
                    {chapters.map((chapter, index) => (
                        <li key={chapter.id}>
                            <a
                                href={`#${chapter.id}`}
                                className="group/item flex items-center gap-3 py-2.5 text-sm transition-colors"
                            >
                                <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint transition-colors group-hover/item:text-brand">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="flex-1 text-body transition-colors group-hover/item:text-brand">
                                    {chapter.title}
                                </span>
                                <span
                                    aria-hidden
                                    className="-translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                >
                                    ↓
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Supporting Materials */}
            <div className="mt-8">
                <SectionHeader label="Supporting Materials" href="#supporting-materials" />
                <ul className="mt-3 space-y-2 text-sm">
                    {materials.length ? (
                        materials.map((resource) => (
                            <li key={resource.href}>
                                <ResourceLink {...resource} tone="muted" />
                            </li>
                        ))
                    ) : (
                        <li className="text-muted">Coming soon</li>
                    )}
                </ul>
            </div>

            {/* Next Learning Path */}
            <div className="mt-8">
                <SectionHeader label="Next Learning Path" href="#next-learning-path" />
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
