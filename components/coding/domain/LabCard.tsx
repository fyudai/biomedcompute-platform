import Link from "next/link";

import type { CodingLab } from "@/features/coding-content/types";
import { authoredSections, LAB_SECTIONS } from "@/features/coding-content/sections";

interface Props {
    lab: CodingLab;
    index: number;
}

export default function LabCard({ lab, index }: Props) {
    const available = lab.status === "available";
    const authored = authoredSections(lab).size;
    const objectives = lab.overview?.objectives.slice(0, 4) ?? [];

    return (
        <section
            id={lab.id}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8 transition-all duration-300 ${
                available
                    ? "hover:border-brand hover:shadow-lg hover:shadow-brand/5"
                    : ""
            }`}
        >
            {/* Accent bar that fills in on hover */}
            {available && (
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
            )}

            {/* Eyebrow */}
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                <span className="tabular-nums text-brand">
                    Lab {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-hairline transition-colors duration-300 group-hover:bg-brand/40" />
                <span className="tabular-nums">
                    {available
                        ? `${authored} / ${LAB_SECTIONS.length} sections`
                        : "Planned"}
                </span>
            </div>

            {/* Title */}
            {available ? (
                <Link href={lab.href} className="group/title mt-4 flex items-baseline gap-2">
                    <h3 className="font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                        {lab.title}
                    </h3>
                    <span
                        aria-hidden
                        className="text-brand opacity-0 transition-all duration-200 group-hover/title:translate-x-1 group-hover/title:opacity-100"
                    >
                        →
                    </span>
                </Link>
            ) : (
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-muted">
                    {lab.title}
                </h3>
            )}

            {/* Summary */}
            <p className="mt-3 text-sm leading-relaxed text-body">{lab.summary}</p>

            {/* Meta */}
            {(lab.level || lab.language) && (
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    {[lab.level, lab.language].filter(Boolean).map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}

            {/* What you build — only once the lab is authored */}
            {objectives.length > 0 && (
                <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                    {objectives.map((objective, i) => (
                        <li key={objective} className="flex items-start gap-3 py-2.5 text-sm">
                            <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1 text-body">{objective}</span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
