import ContentSection from "@/components/ui/ContentSection";
import type { ExerciseKind, LabExercise } from "@/features/coding-content/types";

interface Props {
    index: number;
    exercises?: LabExercise[];
}

const KIND_LABEL: Record<ExerciseKind, string> = {
    "complete-the-code": "Complete the code",
    modify: "Modify",
    improve: "Improve",
    compare: "Compare",
    analyze: "Analyze",
    "open-ended": "Open-ended",
};

export default function ExercisesCard({ index, exercises }: Props) {
    const authored = Boolean(exercises?.length);

    return (
        <ContentSection
            id="exercises"
            index={index}
            label="Exercises"
            meta={authored ? `${exercises!.length} exercises` : undefined}
            authored={authored}
        >
            {exercises && (
                <ol className="mt-6 divide-y divide-hairline border-t border-hairline">
                    {exercises.map((exercise, exerciseIndex) => (
                        <li key={exercise.id} className="flex gap-4 py-5">
                            <span className="w-6 shrink-0 pt-0.5 tabular-nums text-xs font-semibold text-faint">
                                {String(exerciseIndex + 1).padStart(2, "0")}
                            </span>
                            <div className="flex-1">
                                <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
                                    {KIND_LABEL[exercise.kind]}
                                </span>
                                <p className="mt-2 leading-relaxed text-body">
                                    {exercise.prompt}
                                </p>
                                {exercise.hint && (
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        <span className="font-medium text-faint">
                                            Hint ·{" "}
                                        </span>
                                        {exercise.hint}
                                    </p>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            )}
        </ContentSection>
    );
}
