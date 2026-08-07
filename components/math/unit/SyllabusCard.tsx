import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import type { MathChapter } from "@/features/math-content/types";

/**
 * §3 (the hub's own navigation) — the chapters of the unit and the lectures
 * inside them.
 *
 * This replaces the grid of one-card-per-chapter the unit page used to render.
 * The chapters were never the page's content; they are its table of contents,
 * and giving each one a full-width card said otherwise.
 *
 * Lecture numbering is unit-wide (see `withLectureRoutes`), so the count runs
 * straight through the chapter breaks — a reader counting "Lecture 7" finds it
 * in whichever chapter it lands.
 *
 * Every lecture is `status: "planned"` until Phase 2 of
 * `docs/roadmap/mathClassDevelopment.md` ships the lecture route. A planned
 * lecture renders as text, not a link — the same rule that keeps 24 planned
 * Coding Labs listed without any of them 404ing.
 */
export default function SyllabusCard({
    index,
    chapters,
}: {
    index: number;
    chapters: MathChapter[];
}) {
    const lectures = chapters.reduce(
        (total, chapter) => total + chapter.lectures.length,
        0,
    );
    const available = chapters.reduce(
        (total, chapter) =>
            total +
            chapter.lectures.filter((lecture) => lecture.status === "available")
                .length,
        0,
    );

    return (
        <ContentSection
            id="syllabus"
            index={index}
            label="Syllabus"
            meta={`${lectures} lectures`}
            authored={chapters.length > 0}
        >
            {available === 0 && (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                    The syllabus below is the plan for this unit. Individual
                    lectures are not published yet.
                </p>
            )}

            <div className="mt-8 space-y-10">
                {chapters.map((chapter, chapterIndex) => (
                    <section key={chapter.id} id={chapter.id}>
                        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                            <span className="tabular-nums text-brand">
                                Chapter {String(chapterIndex + 1).padStart(2, "0")}
                            </span>
                            <span className="h-px flex-1 bg-hairline" />
                            <span className="tabular-nums">
                                {chapter.lectures.length} lectures
                            </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-medium leading-tight text-ink">
                            {chapter.title}
                        </h3>

                        <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
                            {chapter.lectures.map((lecture) => (
                                <li
                                    key={lecture.id}
                                    className="flex items-baseline gap-3 py-2.5 text-sm"
                                >
                                    <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint">
                                        {String(lecture.lecture).padStart(2, "0")}
                                    </span>

                                    {lecture.status === "available" ? (
                                        <Link
                                            href={lecture.href}
                                            className="group/lecture flex flex-1 items-baseline gap-2 text-body transition hover:text-brand"
                                        >
                                            <span>{lecture.title}</span>
                                            <span
                                                aria-hidden
                                                className="text-brand transition-transform duration-300 group-hover/lecture:translate-x-1"
                                            >
                                                →
                                            </span>
                                        </Link>
                                    ) : (
                                        <>
                                            <span className="flex-1 text-muted">
                                                {lecture.title}
                                            </span>
                                            <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-faint">
                                                Planned
                                            </span>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </ContentSection>
    );
}
