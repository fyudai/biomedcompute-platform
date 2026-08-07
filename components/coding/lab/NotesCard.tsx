import ContentSection from "@/components/ui/ContentSection";
import type { LabNote } from "@/features/coding-content/types";

interface Props {
    index: number;
    notes?: LabNote[];
}

// Section 13 — the material that would derail the main flow. Rendered as
// collapsed <details> so the page stays scannable for a first read.
export default function NotesCard({ index, notes }: Props) {
    const authored = Boolean(notes?.length);

    return (
        <ContentSection
            id="notes"
            index={index}
            label="Supplementary Notes"
            meta={authored ? `${notes!.length} notes` : undefined}
            authored={authored}
        >
            {notes && (
                <div className="mt-6 divide-y divide-hairline border-t border-hairline">
                    {notes.map((note) => (
                        <details key={note.id} className="group/note py-4">
                            <summary className="flex cursor-pointer items-center gap-3 text-sm font-medium text-ink transition-colors hover:text-brand">
                                <span
                                    aria-hidden
                                    className="text-brand transition-transform duration-200 group-open/note:rotate-90"
                                >
                                    ›
                                </span>
                                {note.title}
                            </summary>
                            <div className="mt-3 space-y-3 pl-6">
                                {note.body.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="text-sm leading-relaxed text-muted"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </details>
                    ))}
                </div>
            )}
        </ContentSection>
    );
}
