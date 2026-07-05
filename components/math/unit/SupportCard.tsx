import ResourceLink from "./ResourceLink";
import { Eyebrow, panelClass } from "@/components/ui/Card";
import CardEyebrow from "@/components/ui/CardEyebrow";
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
            <CardEyebrow left={title} />
            {items.length ? (
                <ul className="mt-3 space-y-2 text-sm">
                    {items.map((resource) => (
                        <li key={resource.href}>
                            <ResourceLink {...resource} />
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
        <div id="supporting-materials" className={`${panelClass} scroll-mt-25`}>
            <Eyebrow>Supporting Materials</Eyebrow>

            <div className="mt-6 grid grid-cols-2 gap-12">
                <ResourceColumn title="Further reading" items={reading} />
                <ResourceColumn title="Supplementary notes" items={notes} />
            </div>
        </div>
    );
}
