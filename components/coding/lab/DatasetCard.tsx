import ContentSection from "@/components/ui/ContentSection";
import ResourceLink from "@/components/ui/ResourceLink";
import { MinorHeader } from "@/components/ui/primitives";
import type { LabDataset } from "@/features/coding-content/types";

interface Props {
    index: number;
    dataset?: LabDataset;
}

export default function DatasetCard({ index, dataset }: Props) {
    return (
        <ContentSection
            id="dataset"
            index={index}
            label="Biomedical Dataset"
            meta={dataset?.modality}
            authored={Boolean(dataset)}
        >
            {dataset && (
                <>
                    <p className="mt-6 font-display text-xl text-ink">
                        {dataset.name}
                    </p>
                    <p className="mt-4 leading-relaxed text-body">
                        {dataset.description}
                    </p>

                    <div className="mt-8">
                        <MinorHeader label="What we compute" />
                        <p className="mt-3 text-sm leading-relaxed text-body">
                            {dataset.task}
                        </p>
                    </div>

                    <div className="mt-8">
                        <MinorHeader label="How to read the result" />
                        <p className="mt-3 text-sm leading-relaxed text-body">
                            {dataset.interpretation}
                        </p>
                    </div>

                    {dataset.sources && (
                        <div className="mt-8">
                            <MinorHeader label="Where the data comes from" />
                            <ul className="mt-3 space-y-3 text-sm">
                                {dataset.sources.map((source) => (
                                    <li key={source.label}>
                                        <ResourceLink {...source} />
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
