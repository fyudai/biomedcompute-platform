import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader, NumberedList, PairList } from "@/components/ui/primitives";
import type { UnitSummary } from "@/features/math-content/types";

// §9 — the conceptual picture to leave with. Misconceptions are listed as
// claim-and-correction rather than prose: the roadmap asks for "common
// misconceptions" explicitly, and naming the wrong belief is what makes it
// correctable.
export default function SummaryCard({
    index,
    summary,
}: {
    index: number;
    summary?: UnitSummary;
}) {
    return (
        <ContentSection
            id="summary"
            index={index}
            label="Summary"
            authored={Boolean(summary)}
        >
            {summary && (
                <>
                    <div className="mt-6">
                        <MinorHeader
                            label="Key ideas"
                            trailing={`${summary.keyIdeas.length}`}
                        />
                        <NumberedList items={summary.keyIdeas} />
                    </div>

                    {summary.misconceptions && summary.misconceptions.length > 0 && (
                        <div className="mt-8">
                            <MinorHeader label="Common misconceptions" />
                            <PairList
                                items={summary.misconceptions.map((entry) => ({
                                    term: entry.claim,
                                    detail: entry.correction,
                                }))}
                            />
                        </div>
                    )}
                </>
            )}
        </ContentSection>
    );
}
