import ContentSection from "@/components/ui/ContentSection";
import type { LectureExercise } from "@/features/math-content/types";

const KIND_LABEL: Record<LectureExercise["kind"], string> = {
    conceptual: "Conceptual",
    derivation: "Derivation",
    visual: "Visual",
    parameter: "Parameter",
    thought: "Thought experiment",
};

/**
 * §10 — exercises that reward understanding rather than arithmetic.
 *
 * The hint is always visible and the answer is behind a `<details>`. That is a
 * deliberate half-measure: the answer is in the static HTML either way, so
 * this is not security, it is friction — enough that a reader has to decide to
 * look, which is the whole pedagogical point. Nothing is graded and nothing is
 * stored, so there is no state to get wrong.
 */
export default function ExercisesCard({
    index,
    exercises,
}: {
    index: number;
    exercises?: LectureExercise[];
}) {
    return (
        <ContentSection
            id="exercises"
            index={index}
            label="Exercises"
            meta={exercises?.length ? `${exercises.length}` : undefined}
            authored={Boolean(exercises?.length)}
        >
            {exercises && exercises.length > 0 && (
                <ol className="mt-6 space-y-5">
                    {exercises.map((exercise, exerciseIndex) => (
                        <li
                            key={exercise.id}
                            id={exercise.id}
                            className="rounded-xl border border-hairline p-5 transition-colors hover:border-brand"
                        >
                            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                                <span className="tabular-nums text-brand">
                                    {String(exerciseIndex + 1).padStart(2, "0")}
                                </span>
                                <span className="h-px flex-1 bg-hairline" />
                                <span>{KIND_LABEL[exercise.kind]}</span>
                            </div>

                            <p className="mt-3 leading-relaxed text-body">
                                {exercise.prompt}
                            </p>

                            {exercise.hint && (
                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                    <span className="font-medium text-ink">
                                        Hint.{" "}
                                    </span>
                                    {exercise.hint}
                                </p>
                            )}

                            {exercise.answer && (
                                <details className="group/answer mt-4">
                                    <summary className="cursor-pointer list-none text-xs font-medium uppercase tracking-[0.14em] text-brand transition-colors hover:text-brand-strong">
                                        <span className="group-open/answer:hidden">
                                            Show answer
                                        </span>
                                        <span className="hidden group-open/answer:inline">
                                            Hide answer
                                        </span>
                                    </summary>
                                    <p className="mt-3 border-l-2 border-brand pl-4 text-sm leading-relaxed text-muted">
                                        {exercise.answer}
                                    </p>
                                </details>
                            )}
                        </li>
                    ))}
                </ol>
            )}
        </ContentSection>
    );
}
