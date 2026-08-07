import ContentSection from "@/components/ui/ContentSection";
import type { UnitRationale } from "@/features/math-content/types";

// §2 — motivation before equations. The roadmap's design principle is that a
// learner should have a reason to care before any notation appears, so this
// sits above every section that introduces some.
export default function RationaleCard({
    index,
    rationale,
}: {
    index: number;
    rationale?: UnitRationale;
}) {
    return (
        <ContentSection
            id="rationale"
            index={index}
            label="Why This Mathematics"
            lead={rationale?.summary}
            authored={Boolean(rationale)}
        >
            {rationale && (
                <dl className="mt-8 space-y-6">
                    {rationale.questions.map((entry) => (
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
            )}
        </ContentSection>
    );
}
