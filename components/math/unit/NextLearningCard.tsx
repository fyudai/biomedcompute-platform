import Link from "next/link";
import { nextLearningPaths } from "@/features/math-content/links";

export default function NextLearningCard() {
    return (
        <div
            id="next-learning-path"
            className="rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8 scroll-mt-25"
        >
            {/* Eyebrow */}
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                Next Learning Paths
            </span>

            <div className="mt-6 grid grid-cols-2 gap-6">
                {nextLearningPaths.map((path) => (
                    <Link
                        key={path.href}
                        href={path.href}
                        className="group relative col-span-1 flex flex-col overflow-hidden rounded-xl border border-hairline p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-md hover:shadow-brand/5"
                    >
                        {/* Accent bar that fills in on hover */}
                        <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

                        <div className="flex items-center justify-between gap-2">
                            <p className="font-display font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                                {path.label}
                            </p>
                            <span
                                aria-hidden
                                className="text-brand transition-transform duration-300 group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                            {path.description}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
