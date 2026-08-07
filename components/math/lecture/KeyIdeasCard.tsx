import ContentSection from "@/components/ui/ContentSection";
import Formula from "@/components/ui/Formula";
import { MinorHeader, NumberedList } from "@/components/ui/primitives";
import type { LectureKeyIdeas } from "@/features/math-content/types";

// §9 at lecture scale — what to remember from this one idea.
export default function KeyIdeasCard({
    index,
    keyIdeas,
}: {
    index: number;
    keyIdeas?: LectureKeyIdeas;
}) {
    return (
        <ContentSection
            id="key-ideas"
            index={index}
            label="Key Ideas"
            authored={Boolean(keyIdeas)}
        >
            {keyIdeas && (
                <>
                    <div className="mt-6">
                        <MinorHeader
                            label="Takeaways"
                            trailing={`${keyIdeas.takeaways.length}`}
                        />
                        <NumberedList items={keyIdeas.takeaways} />
                    </div>

                    {keyIdeas.equations && keyIdeas.equations.length > 0 && (
                        <div className="mt-8">
                            <MinorHeader label="Worth remembering" />
                            <ul className="mt-3 space-y-4">
                                {keyIdeas.equations.map((equation) => (
                                    <li
                                        key={equation.formula}
                                        className="rounded-xl border border-hairline px-5 py-4"
                                    >
                                        <Formula tex={equation.formula} display />
                                        <p className="mt-1 text-sm leading-relaxed text-muted">
                                            {equation.meaning}
                                        </p>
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
