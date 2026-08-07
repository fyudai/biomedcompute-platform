import ContentSection from "@/components/ui/ContentSection";
import { BulletList, Columns, MinorHeader, PairList } from "@/components/ui/primitives";
import type { LabAssessment } from "@/features/coding-content/types";

interface Props {
    index: number;
    assessment?: LabAssessment;
}

export default function AssessmentCard({ index, assessment }: Props) {
    return (
        <ContentSection
            id="assessment"
            index={index}
            label="Strengths and Limitations"
            authored={Boolean(assessment)}
        >
            {assessment && (
                <>
                    <Columns>
                        <div>
                            <MinorHeader label="Strengths" />
                            <BulletList items={assessment.strengths} />
                        </div>
                        <div>
                            <MinorHeader label="Limitations" />
                            <BulletList items={assessment.limitations} />
                        </div>
                    </Columns>

                    <div className="mt-8">
                        <MinorHeader label="Typical failure cases" />
                        <PairList
                            items={assessment.failureCases.map((failure) => ({
                                term: failure.scenario,
                                detail: failure.consequence,
                            }))}
                        />
                    </div>
                </>
            )}
        </ContentSection>
    );
}
