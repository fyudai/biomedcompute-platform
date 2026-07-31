import Link from "next/link";

import { pillarApproaches } from "@/features/approach/data";

/**
 * How each pillar teaches, as one block.
 *
 * Rendered in two places — the landing page's Vision section and /about — so
 * the two readings of "our approach" cannot drift apart. The pillar pages
 * themselves no longer repeat it.
 */
export default function ApproachGroups() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {pillarApproaches.map((approach) => (
                <div
                    key={approach.id}
                    className="rounded-2xl border bg-card p-6 text-left"
                >
                    <Link
                        href={approach.href}
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand"
                    >
                        {approach.pillar}
                        <span
                            aria-hidden
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                        >
                            →
                        </span>
                    </Link>

                    <p className="mt-3 text-sm leading-relaxed text-body">
                        {approach.summary}
                    </p>

                    <ol className="mt-6 space-y-5">
                        {approach.steps.map((step, index) => (
                            <li key={step.title} className="flex gap-4">
                                <span
                                    aria-hidden
                                    className="mt-0.5 text-sm font-semibold tabular-nums text-brand"
                                >
                                    0{index + 1}
                                </span>
                                <div>
                                    <h4 className="text-base font-semibold text-ink">
                                        {step.title}
                                    </h4>
                                    <p className="mt-1 text-sm leading-relaxed text-muted">
                                        {step.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            ))}
        </div>
    );
}
