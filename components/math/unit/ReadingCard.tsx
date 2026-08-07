import ContentSection from "@/components/ui/ContentSection";
import ResourceLink from "@/components/ui/ResourceLink";
import type { MathResource } from "@/features/math-content/types";

// §12 — textbooks, courses, and papers that go deeper than the unit does.
export default function ReadingCard({
    index,
    reading,
}: {
    index: number;
    reading?: MathResource[];
}) {
    return (
        <ContentSection
            id="reading"
            index={index}
            label="Further Reading"
            meta={reading?.length ? `${reading.length}` : undefined}
            authored={Boolean(reading?.length)}
        >
            {reading && reading.length > 0 && (
                <ul className="mt-6 space-y-3 text-sm">
                    {reading.map((resource) => (
                        <li key={resource.href}>
                            <ResourceLink {...resource} tone="muted" />
                        </li>
                    ))}
                </ul>
            )}
        </ContentSection>
    );
}
