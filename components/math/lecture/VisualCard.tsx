import ContentSection from "@/components/ui/ContentSection";
import { NumberedList } from "@/components/ui/primitives";
import type { LectureVisual } from "@/features/math-content/types";

/**
 * §5 — visualization is one of the roadmap's design principles, and this is
 * the section that is honest about not being there yet.
 *
 * It describes what to picture and what to look for. The figure itself is
 * Phase 3, gated on how figures get specified — so rather than pretend, the
 * section says plainly that the drawing is still to come. Same instinct as the
 * Coding Lab's Experiment section, which renders its `InteractiveSpec` as a
 * preview until the widget exists.
 */
export default function VisualCard({
    index,
    visual,
}: {
    index: number;
    visual?: LectureVisual;
}) {
    return (
        <ContentSection
            id="visual"
            index={index}
            label="Visual Understanding"
            meta={visual ? "Figure in development" : undefined}
            lead={visual?.summary}
            authored={Boolean(visual)}
        >
            {visual && (
                <>
                    <p className="mt-6 rounded-xl border border-dashed border-hairline px-5 py-4 text-sm leading-relaxed text-muted">
                        The figure this section describes is not drawn yet. What
                        follows is what it will show, and what to look for in it.
                    </p>

                    <div className="mt-8">
                        <NumberedList items={visual.readingGuide} />
                    </div>
                </>
            )}
        </ContentSection>
    );
}
