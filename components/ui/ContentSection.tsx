import type { ReactNode } from "react";

import { NotAuthored } from "@/components/ui/primitives";

interface Props {
    id: string;
    index: number;
    label: string;
    /** Right-hand eyebrow text — a count, a status, a language. */
    meta?: string;
    /** Lead paragraph, set larger than the rest of the section. */
    lead?: string;
    children?: ReactNode;
    /** When false the section still renders, labeled, with a stand-in body. */
    authored?: boolean;
}

/**
 * One numbered section of a long content page: the Coding Lab's 13, and the
 * Math Class's unit and lecture sections.
 *
 * Every section renders whether or not it has content. Both roadmaps define
 * done as "all sections present", and an empty-but-labeled section is a valid
 * intermediate state that makes the authoring gap visible instead of hiding
 * it. `authored={false}` is that state.
 *
 * Nothing here knows what kind of page it is on — the section list, its
 * numbering, and its labels all come from the caller (`LAB_SECTIONS` and, from
 * Phase 1, `UNIT_SECTIONS` / `LECTURE_SECTIONS`).
 */
export default function ContentSection({
    id,
    index,
    label,
    meta,
    lead,
    children,
    authored = true,
}: Props) {
    return (
        <section
            id={id}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8 transition-all duration-300 hover:border-brand hover:shadow-lg hover:shadow-brand/5"
        >
            {/* Accent bar that fills in on hover */}
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

            {/* Eyebrow */}
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                <span className="tabular-nums text-brand">
                    Section {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-hairline transition-colors duration-300 group-hover:bg-brand/40" />
                {meta && <span className="tabular-nums">{meta}</span>}
            </div>

            {/* Title */}
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                {label}
            </h2>

            {lead && (
                <p className="mt-4 text-lg leading-relaxed text-body">{lead}</p>
            )}

            {authored ? children : <NotAuthored />}
        </section>
    );
}
