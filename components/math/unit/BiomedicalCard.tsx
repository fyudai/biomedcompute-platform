import ContentSection from "@/components/ui/ContentSection";
import { PairList } from "@/components/ui/primitives";
import type { UnitBiomedical } from "@/features/math-content/types";

// §8 — where the mathematics earns its place in biomedical science. The
// roadmap treats this as non-optional: a unit that cannot name a biomedical
// use is a unit that has drifted back into being a general maths course.
export default function BiomedicalCard({
    index,
    biomedical,
}: {
    index: number;
    biomedical?: UnitBiomedical;
}) {
    return (
        <ContentSection
            id="biomedical"
            index={index}
            label="Biomedical Motivation"
            lead={biomedical?.summary}
            authored={Boolean(biomedical)}
        >
            {biomedical && (
                <div className="mt-8">
                    <PairList
                        items={biomedical.applications.map((application) => ({
                            term: application.area,
                            detail: application.description,
                        }))}
                    />
                </div>
            )}
        </ContentSection>
    );
}
