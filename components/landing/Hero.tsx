import Container from "@/components/ui/Container";
import { CTAButtons } from "@/features/landing/data";

import Link from "next/link";

export default function Hero() {
    return (
        <section className="flex items-center pt-28 pb-8 lg:min-h-[80vh] lg:pt-30">
            <Container>
                {/* Main text */}
                <div className="text-center">
                    <h1 className="font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl md:text-7xl/25">
                        Building Computational Intuition{" "}
                        <span className="text-muted md:block">
                            in Biomedical Research
                        </span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed sm:text-lg">
                        BioMedCompute Lab is a living computational platform that combines mathematical learning, algorithm implementation, real-world biomedical research applications, and frontier scientific discovery in one unified ecosystem.
                    </p>
                </div>

                {/* CTA buttons — the four pillars as a guided path */}
                <div className="grid grid-cols-1 gap-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
                    {CTAButtons.map((cta, i) => (
                        <Link
                            key={cta.id}
                            href={cta.href}
                            className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                            {/* Accent bar that fills in on hover */}
                            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

                            {/* Numbered eyebrow */}
                            <div className="flex items-center gap-2.5">
                                <span className="font-display text-sm font-semibold tabular-nums text-brand">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span className="h-px flex-1 bg-hairline transition-colors duration-300 group-hover:bg-brand/40" />
                                <span className="text-xs font-medium uppercase tracking-[0.14em] text-faint">
                                    {cta.kicker}
                                </span>
                            </div>

                            <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-brand">
                                {cta.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                {cta.description}
                            </p>

                            <div className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-brand">
                                Explore
                                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                                    →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <span className="rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-brand">
                        Currently under active development
                    </span>
                </div>
            </Container>
        </section>
    );
}