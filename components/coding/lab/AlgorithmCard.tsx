import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader } from "@/components/ui/primitives";
import type { LabAlgorithm } from "@/features/coding-content/types";

interface Props {
    index: number;
    algorithm?: LabAlgorithm;
}

// Section 4 — the equation becomes a procedure. The flowchart is rendered
// from the `pipeline` array so authors write stages, not markup.
export default function AlgorithmCard({ index, algorithm }: Props) {
    return (
        <ContentSection
            id="algorithm"
            index={index}
            label="Algorithm Design"
            meta={algorithm ? `${algorithm.pipeline.length} stages` : undefined}
            lead={algorithm?.summary}
            authored={Boolean(algorithm)}
        >
            {algorithm && (
                <>
                    {/* Flowchart */}
                    <div className="mt-8">
                        <MinorHeader label="Computational pipeline" />
                        <ol className="mt-4 flex flex-col items-center">
                            {algorithm.pipeline.map((stage, stageIndex) => (
                                <li
                                    key={stage}
                                    className="flex w-full flex-col items-center"
                                >
                                    <div className="w-full max-w-xl rounded-xl border border-hairline px-5 py-3 text-center text-sm text-body transition-colors hover:border-brand">
                                        {stage}
                                    </div>
                                    {stageIndex < algorithm.pipeline.length - 1 && (
                                        <span
                                            aria-hidden
                                            className="py-1 text-brand"
                                        >
                                            ↓
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* Pseudocode */}
                    <div className="mt-8">
                        <MinorHeader label="Pseudocode" />
                        <div className="mt-3 overflow-x-auto rounded-xl border border-hairline">
                            <pre className="min-w-full p-5 text-[13px] leading-relaxed">
                                <code className="font-mono text-body">
                                    {algorithm.pseudocode}
                                </code>
                            </pre>
                        </div>
                    </div>

                    {/* Complexity */}
                    <div className="mt-8">
                        <MinorHeader label="Complexity" />
                        <dl className="mt-3 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-hairline p-4">
                                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                                    Time
                                </dt>
                                <dd className="mt-1 text-sm leading-relaxed text-body">
                                    {algorithm.complexity.time}
                                </dd>
                            </div>
                            <div className="rounded-xl border border-hairline p-4">
                                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                                    Space
                                </dt>
                                <dd className="mt-1 text-sm leading-relaxed text-body">
                                    {algorithm.complexity.space}
                                </dd>
                            </div>
                        </dl>
                        {algorithm.complexity.note && (
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                {algorithm.complexity.note}
                            </p>
                        )}
                    </div>
                </>
            )}
        </ContentSection>
    );
}
