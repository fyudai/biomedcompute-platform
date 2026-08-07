import ResourceLink from "@/components/ui/ResourceLink";
import type { MathResources } from "@/features/math-content/types";

interface Props {
    resources?: MathResources;
}

function ResourceColumn({
    title,
    items,
}: {
    title: string;
    items: { label: string; href: string }[];
}) {
    return (
        <div className="col-span-1">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                <span>{title}</span>
                <span className="h-px flex-1 bg-hairline" />
            </div>
            {items.length ? (
                <ul className="mt-3 space-y-2 text-sm">
                    {items.map((resource) => (
                        <li key={resource.href}>
                            <ResourceLink {...resource} tone="muted" />
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-3 text-sm text-muted">Coming soon</p>
            )}
        </div>
    );
}

export default function SupportingMaterialCard({ resources }: Props) {
    const reading = resources?.reading ?? [];
    const notes = resources?.notes ?? [];

    return (
        <div
            id="supporting-materials"
            className="rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8"
        >
            {/* Eyebrow */}
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Supporting Materials
            </span>

            <div className="mt-6 grid grid-cols-2 gap-12">
                <ResourceColumn title="Further reading" items={reading} />
                <ResourceColumn title="Supplementary notes" items={notes} />
            </div>
        </div>
    );
}
