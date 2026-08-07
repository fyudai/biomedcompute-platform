import CodeBlock from "./CodeBlock";
import ContentSection from "@/components/ui/ContentSection";
import PythonRuntime from "./PythonRuntime";
import RunnableCode from "./RunnableCode";
import { BulletList, MinorHeader } from "@/components/ui/primitives";
import type { LabImplementation } from "@/features/coding-content/types";

interface Props {
    index: number;
    implementation?: LabImplementation;
}

export default function ImplementationCard({ index, implementation }: Props) {
    return (
        <ContentSection
            id="implementation"
            index={index}
            label="Implementation From Scratch"
            meta={
                implementation
                    ? `${implementation.samples.length} listings`
                    : undefined
            }
            lead={implementation?.summary}
            authored={Boolean(implementation)}
        >
            {implementation && (
                <>
                    {/* One interpreter for the whole section: the listings are
                        cumulative, so they must share a namespace. */}
                    <PythonRuntime samples={implementation.samples}>
                        <div className="mt-8 space-y-6">
                            {implementation.samples.map((sample) =>
                                sample.runnable ? (
                                    <RunnableCode
                                        key={sample.id}
                                        sample={sample}
                                    />
                                ) : (
                                    <CodeBlock key={sample.id} {...sample} />
                                ),
                            )}
                        </div>
                    </PythonRuntime>

                    {implementation.numericalNotes && (
                        <div className="mt-8">
                            <MinorHeader label="Numerical considerations" />
                            <BulletList items={implementation.numericalNotes} />
                        </div>
                    )}
                </>
            )}
        </ContentSection>
    );
}
