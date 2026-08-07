import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader, PairList } from "@/components/ui/primitives";
import type { LectureIntuition } from "@/features/math-content/types";

// §4 — "what does this equation actually represent?" The roadmap puts
// intuition before formalism as a design principle; this is the section that
// pays that off, and it is written to be readable before §3 rather than after.
export default function IntuitionCard({
    index,
    intuition,
}: {
    index: number;
    intuition?: LectureIntuition;
}) {
    return (
        <ContentSection
            id="intuition"
            index={index}
            label="Mathematical Intuition"
            lead={intuition?.summary}
            authored={Boolean(intuition)}
        >
            {intuition && (
                <>
                    <dl className="mt-8 space-y-6">
                        {intuition.questions.map((entry) => (
                            <div
                                key={entry.question}
                                className="border-l-2 border-hairline pl-5 transition-colors hover:border-brand"
                            >
                                <dt className="font-display text-lg font-medium leading-snug text-ink">
                                    {entry.question}
                                </dt>
                                <dd className="mt-2 leading-relaxed text-muted">
                                    {entry.answer}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    {intuition.edgeCases && intuition.edgeCases.length > 0 && (
                        <div className="mt-8">
                            <MinorHeader label="At the extremes" />
                            <PairList
                                items={intuition.edgeCases.map((edge) => ({
                                    term: edge.scenario,
                                    detail: edge.behaviour,
                                }))}
                            />
                        </div>
                    )}
                </>
            )}
        </ContentSection>
    );
}
