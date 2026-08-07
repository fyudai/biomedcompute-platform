import ContentSection from "@/components/ui/ContentSection";
import Formula from "@/components/ui/Formula";
import { MinorHeader } from "@/components/ui/primitives";
import type { LectureDerivation } from "@/features/math-content/types";

// §6 — where the equations come from, for readers who want it. Every step
// carries its justification beside it: a derivation whose steps are unlabeled
// is a proof to copy rather than an argument to follow.
export default function DerivationCard({
    index,
    derivation,
}: {
    index: number;
    derivation?: LectureDerivation;
}) {
    return (
        <ContentSection
            id="derivation"
            index={index}
            label="Derivation"
            meta={derivation ? `${derivation.steps.length} steps` : undefined}
            lead={derivation?.summary}
            authored={Boolean(derivation)}
        >
            {derivation && (
                <>
                    <ol className="mt-8 space-y-5">
                        {derivation.steps.map((step, stepIndex) => (
                            <li
                                key={step.formula}
                                className="flex gap-4 border-l-2 border-hairline pl-5 transition-colors hover:border-brand"
                            >
                                <span className="w-6 shrink-0 pt-1 text-xs font-semibold tabular-nums text-faint">
                                    {String(stepIndex + 1).padStart(2, "0")}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <Formula tex={step.formula} display />
                                    <p className="mt-1 text-sm leading-relaxed text-muted">
                                        {step.justification}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    {derivation.identities &&
                        derivation.identities.length > 0 && (
                            <div className="mt-8">
                                <MinorHeader label="Identities used" />
                                <ul className="mt-3 divide-y divide-hairline border-t border-hairline">
                                    {derivation.identities.map((identity) => (
                                        <li
                                            key={identity.name}
                                            className="py-3"
                                        >
                                            <p className="text-sm font-medium text-ink">
                                                {identity.name}
                                            </p>
                                            <Formula tex={identity.formula} display />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                </>
            )}
        </ContentSection>
    );
}
