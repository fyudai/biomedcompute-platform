import ContentSection from "@/components/ui/ContentSection";
import ResourceLink from "@/components/ui/ResourceLink";
import type { LabResource } from "@/features/coding-content/types";

interface Props {
    index: number;
    reading?: LabResource[];
}

export default function ReadingCard({ index, reading }: Props) {
    const authored = Boolean(reading?.length);

    return (
        <ContentSection
            id="reading"
            index={index}
            label="Further Reading"
            meta={authored ? `${reading!.length} references` : undefined}
            authored={authored}
        >
            {reading && (
                <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                    {reading.map((resource) => (
                        <li key={resource.label} className="py-4">
                            <ResourceLink {...resource} />
                        </li>
                    ))}
                </ul>
            )}
        </ContentSection>
    );
}
