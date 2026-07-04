import Link from "next/link";
import { nextLearningPaths } from "@/features/math-content/links";

export default function NextLearningCard() {
    return (
        <div id="next-learning-path" className="rounded-2xl border bg-white p-8 scroll-mt-25">
            <h3 className="text-xl font-semibold">
                Next Learning Paths
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-12">
                {nextLearningPaths.map((path) => (
                    <Link
                        key={path.href}
                        href={path.href}
                        className="group col-span-1 rounded-xl border p-4 transition hover:bg-sky-50"
                    >
                        <p className="font-medium transition group-hover:text-sky-700">
                            {path.label}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                            {path.description}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
