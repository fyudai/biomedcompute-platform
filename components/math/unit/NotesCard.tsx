import ContentSection from "@/components/ui/ContentSection";
import ResourceLink from "@/components/ui/ResourceLink";
import type { MathResource } from "@/features/math-content/types";

// §13 — optional depth: proofs, alternative formulations, extended treatments.
// Kept last so it never interrupts the main line of the unit.
export default function NotesCard({
    index,
    notes,
}: {
    index: number;
    notes?: MathResource[];
}) {
    return (
        <ContentSection
            id="notes"
            index={index}
            label="Supplementary Notes"
            meta={notes?.length ? `${notes.length}` : undefined}
            authored={Boolean(notes?.length)}
        >
            {notes && notes.length > 0 && (
                <ul className="mt-6 space-y-3 text-sm">
                    {notes.map((resource) => (
                        <li key={resource.href}>
                            <ResourceLink {...resource} tone="muted" />
                        </li>
                    ))}
                </ul>
            )}
        </ContentSection>
    );
}
