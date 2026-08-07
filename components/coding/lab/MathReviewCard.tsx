import Link from "next/link";

import ContentSection from "@/components/ui/ContentSection";
import { BulletList, Columns, MinorHeader } from "@/components/ui/primitives";
import type { LabMathReview } from "@/features/coding-content/types";

interface Props {
    index: number;
    mathReview?: LabMathReview;
}

// Section 3 reviews only what the implementation needs, and hands off to the
// Math Class unit for the full development.
export default function MathReviewCard({ index, mathReview }: Props) {
    return (
        <ContentSection
            id="math-review"
            index={index}
            label="Mathematical Review"
            meta={
                mathReview ? `${mathReview.definitions.length} definitions` : undefined
            }
            lead={mathReview?.summary}
            authored={Boolean(mathReview)}
        >
            {mathReview && (
                <>
                    {/* Definitions */}
                    <div className="mt-8 space-y-4">
                        {mathReview.definitions.map((definition) => (
                            <div
                                key={definition.term}
                                className="rounded-xl border border-hairline p-5 transition-colors hover:border-brand"
                            >
                                <p className="text-sm font-semibold text-ink">
                                    {definition.term}
                                </p>
                                <p className="mt-3 overflow-x-auto font-mono text-[15px] text-brand">
                                    {definition.formula}
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                    {definition.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8">
                        <MinorHeader label="Intuition" />
                        <BulletList items={mathReview.intuition} />
                    </div>

                    <Columns>
                        <div>
                            <MinorHeader label="Inputs" />
                            <BulletList items={mathReview.inputs} />
                        </div>
                        <div>
                            <MinorHeader label="Outputs" />
                            <BulletList items={mathReview.outputs} />
                        </div>
                    </Columns>

                    <div className="mt-8">
                        <MinorHeader label="Assumptions" />
                        <BulletList items={mathReview.assumptions} />
                    </div>

                    {/* Hand-off to the Math Class */}
                    {mathReview.mathClass && (
                        <Link
                            href={mathReview.mathClass.href}
                            className="group/link mt-8 flex items-center gap-4 rounded-xl border border-hairline p-5 transition-all duration-300 hover:border-brand hover:shadow-md hover:shadow-brand/5"
                        >
                            <div className="flex-1">
                                <p className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                                    Full development
                                </p>
                                <p className="mt-1 font-display font-semibold text-ink transition-colors group-hover/link:text-brand">
                                    {mathReview.mathClass.label}
                                </p>
                                {mathReview.mathClass.description && (
                                    <p className="mt-1 text-sm leading-relaxed text-muted">
                                        {mathReview.mathClass.description}
                                    </p>
                                )}
                            </div>
                            <span
                                aria-hidden
                                className="text-brand transition-transform duration-300 group-hover/link:translate-x-1"
                            >
                                →
                            </span>
                        </Link>
                    )}
                </>
            )}
        </ContentSection>
    );
}
