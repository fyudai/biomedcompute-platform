import ContentSection from "@/components/ui/ContentSection";
import FigureView from "@/components/ui/figure";
import { MinorHeader, NumberedList } from "@/components/ui/primitives";
import type { LectureVisual } from "@/features/math-content/types";

/**
 * §5 — visualization, one of the roadmap's design principles.
 *
 * `readingGuide` is not made redundant by the figures and is not a caption for
 * them: it is what to look *for*, and it is what carries the section on a
 * lecture whose figure has not been drawn yet. So both render, guide last —
 * you look at the picture, then are told what you are looking at.
 */
export default function VisualCard({
    index,
    visual,
}: {
    index: number;
    visual?: LectureVisual;
}) {
    const figures = visual?.figures ?? [];

    return (
        <ContentSection
            id="visual"
            index={index}
            label="Visual Understanding"
            meta={
                visual && figures.length === 0 ? "Figure in development" : undefined
            }
            lead={visual?.summary}
            authored={Boolean(visual)}
        >
            {visual && (
                <>
                    {figures.length === 0 ? (
                        <p className="mt-6 rounded-xl border border-dashed border-hairline px-5 py-4 text-sm leading-relaxed text-muted">
                            The figure this section describes is not drawn yet.
                            What follows is what it will show, and what to look
                            for in it.
                        </p>
                    ) : (
                        figures.map((figure, figureIndex) => (
                            <FigureView
                                key={figure.caption}
                                id={`figure-${index}-${figureIndex}`}
                                spec={figure}
                            />
                        ))
                    )}

                    <div className="mt-8">
                        <MinorHeader label="What to look for" />
                        <NumberedList items={visual.readingGuide} />
                    </div>
                </>
            )}
        </ContentSection>
    );
}
