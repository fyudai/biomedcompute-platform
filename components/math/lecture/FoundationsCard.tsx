import ContentSection from "@/components/ui/ContentSection";
import Formula from "@/components/ui/Formula";
import { BulletList, MinorHeader } from "@/components/ui/primitives";
import type { LectureFoundations } from "@/features/math-content/types";

// §3 — the definitions everything after this rests on. Each one pairs the
// notation with a sentence of plain language, because a definition a learner
// cannot read aloud is a definition they will not use.
export default function FoundationsCard({
    index,
    foundations,
}: {
    index: number;
    foundations?: LectureFoundations;
}) {
    return (
        <ContentSection
            id="foundations"
            index={index}
            label="Mathematical Foundations"
            lead={foundations?.summary}
            authored={Boolean(foundations)}
        >
            {foundations && (
                <>
                    <ul className="mt-8 space-y-6">
                        {foundations.definitions.map((definition) => (
                            <li
                                key={definition.term}
                                className="rounded-xl border border-hairline p-5 transition-colors hover:border-brand"
                            >
                                <p className="font-medium text-ink">
                                    {definition.term}
                                </p>
                                {definition.formula && (
                                    <Formula tex={definition.formula} display />
                                )}
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                    {definition.description}
                                </p>
                            </li>
                        ))}
                    </ul>

                    {foundations.notation && foundations.notation.length > 0 && (
                        <div className="mt-8">
                            <MinorHeader label="Notation" />
                            <dl className="mt-3 divide-y divide-hairline border-t border-hairline">
                                {foundations.notation.map((entry) => (
                                    <div
                                        key={entry.symbol}
                                        className="flex items-baseline gap-4 py-2.5"
                                    >
                                        <dt className="w-24 shrink-0 text-ink">
                                            <Formula tex={entry.symbol} />
                                        </dt>
                                        <dd className="flex-1 text-sm leading-relaxed text-muted">
                                            {entry.meaning}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    )}

                    {foundations.assumptions &&
                        foundations.assumptions.length > 0 && (
                            <div className="mt-8">
                                <MinorHeader label="Assumptions" />
                                <BulletList items={foundations.assumptions} />
                            </div>
                        )}
                </>
            )}
        </ContentSection>
    );
}
