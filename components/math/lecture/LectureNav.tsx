import Link from "next/link";

import type { MathLecture, MathUnit } from "@/features/math-content/types";

/**
 * Prev / next / back, at the foot of a lecture.
 *
 * This is what makes a unit read as a sequence rather than as 15 separate
 * pages reachable only from the syllabus. It walks *available* lectures, so
 * while a unit is part-authored the chain runs between the ones that exist
 * instead of dead-ending on a planned one.
 *
 * Ends of the chain render nothing rather than a disabled control — a greyed
 * button that cannot be pressed is a question the reader has to answer, and
 * the unit link beside it already goes somewhere.
 */
export default function LectureNav({
    unit,
    prev,
    next,
}: {
    unit: MathUnit;
    prev?: MathLecture;
    next?: MathLecture;
}) {
    return (
        <nav
            aria-label="Lecture"
            className="flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-stretch sm:justify-between"
        >
            {prev ? (
                <Link
                    href={prev.href}
                    className="group/prev flex-1 rounded-xl border border-hairline p-5 transition-colors hover:border-brand"
                >
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                        ← Previous
                    </span>
                    <p className="mt-1 font-medium text-ink transition-colors group-hover/prev:text-brand">
                        {prev.title}
                    </p>
                </Link>
            ) : (
                <span className="hidden flex-1 sm:block" aria-hidden />
            )}

            {next ? (
                <Link
                    href={next.href}
                    className="group/next flex-1 rounded-xl border border-hairline p-5 text-right transition-colors hover:border-brand"
                >
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                        Next →
                    </span>
                    <p className="mt-1 font-medium text-ink transition-colors group-hover/next:text-brand">
                        {next.title}
                    </p>
                </Link>
            ) : (
                <Link
                    href={`${unit.href}#syllabus`}
                    className="group/unit flex-1 rounded-xl border border-hairline p-5 text-right transition-colors hover:border-brand"
                >
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                        Back to the unit →
                    </span>
                    <p className="mt-1 font-medium text-ink transition-colors group-hover/unit:text-brand">
                        {unit.title}
                    </p>
                </Link>
            )}
        </nav>
    );
}
