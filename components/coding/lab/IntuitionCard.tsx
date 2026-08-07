import ContentSection from "@/components/ui/ContentSection";
import type { LabIntuition } from "@/features/coding-content/types";

interface Props {
    index: number;
    intuition?: LabIntuition;
}

// Section 6 — predict, then check. The question is shown first and the answer
// underneath it, so a reader can cover the answer and commit to a guess.
export default function IntuitionCard({ index, intuition }: Props) {
    return (
        <ContentSection
            id="intuition"
            index={index}
            label="Computational Intuition"
            meta={intuition ? `${intuition.probes.length} questions` : undefined}
            lead={intuition?.summary}
            authored={Boolean(intuition)}
        >
            {intuition && (
                <ol className="mt-8 divide-y divide-hairline border-t border-hairline">
                    {intuition.probes.map((probe, probeIndex) => (
                        <li key={probe.question} className="flex gap-4 py-5">
                            <span className="w-6 shrink-0 pt-0.5 tabular-nums text-xs font-semibold text-faint">
                                {String(probeIndex + 1).padStart(2, "0")}
                            </span>
                            <div className="flex-1">
                                <p className="font-medium leading-relaxed text-ink">
                                    {probe.question}
                                </p>
                                <p className="mt-2 border-l-2 border-brand/40 pl-4 text-sm leading-relaxed text-muted">
                                    {probe.expectation}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            )}
        </ContentSection>
    );
}
