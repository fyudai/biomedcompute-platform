import ContentSection from "@/components/ui/ContentSection";
import { BulletList, MinorHeader, NumberedList, PairList } from "@/components/ui/primitives";
import type { LabProblem } from "@/features/coding-content/types";

interface Props {
    index: number;
    problem?: LabProblem;
}

// Section 2 states the problem before any mathematics appears — the framing
// question is deliberately the most prominent thing on the card.
export default function ProblemCard({ index, problem }: Props) {
    return (
        <ContentSection
            id="problem"
            index={index}
            label="Computational Problem"
            authored={Boolean(problem)}
        >
            {problem && (
                <>
                    {/* The framing question */}
                    <blockquote className="mt-6 border-l-2 border-brand pl-5">
                        <p className="font-display text-xl leading-relaxed text-ink">
                            {problem.question}
                        </p>
                    </blockquote>

                    <p className="mt-6 leading-relaxed text-body">
                        {problem.statement}
                    </p>

                    <div className="mt-8">
                        <MinorHeader label="Why this is difficult" />
                        <NumberedList items={problem.difficulties} />
                    </div>

                    {problem.naiveApproaches && (
                        <div className="mt-8">
                            <MinorHeader label="Why the obvious answers fail" />
                            <PairList
                                items={problem.naiveApproaches.map((item) => ({
                                    term: item.approach,
                                    detail: item.whyItFails,
                                }))}
                            />
                        </div>
                    )}

                    <div className="mt-8">
                        <MinorHeader label="Assumptions" />
                        <BulletList items={problem.assumptions} />
                    </div>
                </>
            )}
        </ContentSection>
    );
}
