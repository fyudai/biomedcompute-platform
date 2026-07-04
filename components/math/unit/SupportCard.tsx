import ResourceLink from "./ResourceLink";
import type { MathResources } from "@/features/math-content/types";

interface Props {
    resources?: MathResources;
}

export default function SupportingMaterialCard({ resources }: Props) {
    const reading = resources?.reading ?? [];
    const notes = resources?.notes ?? [];

    return (
        <div id="supporting-materials" className="rounded-2xl border bg-white p-8 scroll-mt-25">
            <h3 className="text-xl font-semibold">
                Supporting Materials
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-12">
                <div className="col-span-1 space-y-3">
                    <h4 className="font-medium">Further reading</h4>
                    {reading.length ? (
                        <div className="space-y-2">
                            {reading.map((resource) => (
                                <div key={resource.href}>
                                    <ResourceLink {...resource} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-500">Coming soon</p>
                    )}
                </div>
                <div className="col-span-1 space-y-3">
                    <h4 className="font-medium">Supplementary notes</h4>
                    {notes.length ? (
                        <div className="space-y-2">
                            {notes.map((resource) => (
                                <div key={resource.href}>
                                    <ResourceLink {...resource} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-500">Coming soon</p>
                    )}
                </div>
            </div>
        </div>
    );
}
