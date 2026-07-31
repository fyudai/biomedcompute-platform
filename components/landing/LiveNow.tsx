import Link from "next/link";

import Container from "@/components/ui/Container";
import { curriculum, liveLabs } from "@/features/landing/data";

/**
 * What a visitor can actually open and run today.
 *
 * The rest of the landing page describes the platform's scope; nothing on it
 * distinguished the parts that are built from the parts that are planned. That
 * matters most for the Coding Lab, whose whole claim — derive the method,
 * implement it from scratch, run it in the browser — is only credible if you
 * can see it working.
 *
 * Every number here is derived (see `liveLabs` in features/landing/data.ts).
 * A lab becomes routable by flipping its `status` to "available", and that
 * same flip is what lists it here.
 */
export default function LiveNow() {
    if (liveLabs.length === 0) return null;

    return (
        <section className="py-16 lg:py-20">
            <Container>
                <div className="rounded-3xl border border-hairline bg-card p-6 shadow-sm sm:p-10">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                        <span className="flex items-center gap-2 text-brand">
                            <span
                                aria-hidden
                                className="inline-block h-1.5 w-1.5 rounded-full bg-progress"
                            />
                            Live now
                        </span>
                        <span className="h-px flex-1 bg-hairline" />
                        <span className="tabular-nums text-faint">
                            {liveLabs.length}{" "}
                            {liveLabs.length === 1 ? "lab" : "labs"}
                        </span>
                    </div>

                    <h2 className="mt-4 max-w-2xl font-display text-2xl font-medium tracking-tight text-balance sm:text-3xl">
                        Written from scratch, and runnable in your browser
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                        No installs and no notebooks — the Python in these labs
                        executes in place, on an interpreter that only starts
                        when you press Run.
                    </p>

                    {/* Two columns only once there is something to pair with;
                        a lone card in a 2-col grid reads as a missing tile. */}
                    <ul
                        className={`mt-8 grid gap-4 ${
                            liveLabs.length > 1 ? "lg:grid-cols-2" : ""
                        }`}
                    >
                        {liveLabs.map((lab) => (
                            <li key={lab.id}>
                                <Link
                                    href={lab.href}
                                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand/5"
                                >
                                    {/* Accent bar that fills in on hover */}
                                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

                                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                                        {lab.domain}
                                    </p>
                                    <h3 className="mt-3 font-display text-xl font-semibold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                                        {lab.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-body">
                                        {lab.summary}
                                    </p>

                                    {lab.tags.length > 0 && (
                                        <div className="mt-4 flex flex-wrap gap-2 text-xs">
                                            {lab.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-hairline pt-4 text-sm">
                                        <div>
                                            <dt className="text-xs uppercase tracking-[0.14em] text-faint">
                                                Sections
                                            </dt>
                                            <dd className="mt-1 tabular-nums text-ink">
                                                {lab.sections} / {lab.totalSections}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs uppercase tracking-[0.14em] text-faint">
                                                Runnable listings
                                            </dt>
                                            <dd className="mt-1 tabular-nums text-ink">
                                                {lab.runnable}
                                            </dd>
                                        </div>
                                    </dl>

                                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                                        Open the lab
                                        <span
                                            aria-hidden
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        >
                                            →
                                        </span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* The honest denominator. Saying what is not built yet is
                        what makes the "live" claim above worth anything. */}
                    <p className="mt-8 text-sm leading-relaxed text-muted">
                        The rest of the curriculum is mapped and in progress —{" "}
                        <span className="tabular-nums text-ink">
                            {curriculum.codingLabs} labs
                        </span>{" "}
                        across {curriculum.codingDomains} domains, and{" "}
                        <span className="tabular-nums text-ink">
                            {curriculum.mathUnits} math units
                        </span>{" "}
                        across {curriculum.mathCategories} categories. Planned
                        work is listed everywhere it will appear, and never
                        linked before it exists.
                    </p>
                </div>
            </Container>
        </section>
    );
}
