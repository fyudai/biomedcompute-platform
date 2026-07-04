import Link from "next/link";
import ResourceLink from "./ResourceLink";
import { nextLearningPaths } from "@/features/math-content/links";
import type { MathResources } from "@/features/math-content/types";

interface Props {
    objective: string;
    chapters: {
        title: string;
        id: string;
    }[];
    resources?: MathResources;
}

export default function AboutCard({
    objective,
    chapters,
    resources,
}: Props) {
    const materials = [
        ...(resources?.reading ?? []),
        ...(resources?.notes ?? []),
    ];

    return (
        <div className="rounded-2xl border bg-card p-8">
            <h3 className="text-xl font-semibold">
                About this unit
            </h3>
            <div className="mt-4 space-y-4">
                <div>
                    <p className="font-medium text-muted">
                        {objective}
                    </p>
                </div>

                <div className="">
                    <h3 className="text-xl font-semibold">
                        Chapters
                    </h3>
                    <div className="mt-4 space-y-2">
                        {chapters.map((chapter, index) => (
                            <a key={chapter.id} href={`#${chapter.id}`} className="">
                                <p className="text-muted transition hover:text-brand">
                                    {index + 1}. {chapter.title}
                                </p>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-4 space-y-4">
                <h3 className="text-xl font-semibold">
                    <a href="#supporting-materials" className="transition hover:text-brand">
                        Supporting Materials
                    </a>
                </h3>
                <div className="mt-4 space-y-2">
                    {materials.length ? (
                        materials.map((resource) => (
                            <div key={resource.href}>
                                <ResourceLink {...resource} />
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted">Coming soon</p>
                    )}
                </div>
            </div>
            <div className="mt-4 space-y-4">
                <h3 className="text-xl font-semibold">
                    <a href="#next-learning-path" className="transition hover:text-brand">
                        Next Learning Path
                    </a>
                </h3>
                <div className="mt-4 space-y-2">
                    {nextLearningPaths.map((path) => (
                        <Link key={path.href} href={path.href} className="block">
                            <p className="text-muted transition hover:text-brand">
                                {path.label}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
