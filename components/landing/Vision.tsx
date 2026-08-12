import Link from "next/link";

import Container from "@/components/ui/Container";

/**
 * The closing statement.
 *
 * `ApproachGroups` used to render here — four cards, one per pillar, each with
 * its own three-step arc. It was the third pass over the same four names on one
 * page, and by far the longest. It has not been deleted: /about renders it
 * under "The approach, pillar by pillar", which is where a reader who wants
 * that comparison is already headed, and the link below goes there.
 */
export default function Vision() {
    return (
        <section id="vision" className="py-20 lg:py-28">
            <Container>
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                        Our Vision
                    </h2>
                    <p className="mt-8 text-lg leading-relaxed text-body">
                        BioMedCompute Lab aims to bridge the gap between
                        mathematical theory and real-world biomedical research
                        by providing interactive computational laboratories
                        where users develop intuition through implementation and
                        experimentation.
                    </p>
                    <p className="mt-6 text-base leading-relaxed text-muted">
                        Instead of passive learning, we focus on active
                        construction of knowledge — encouraging users to
                        understand underlying principles, build algorithms from
                        scratch, and explore complex biological systems through
                        computation.
                    </p>

                    <Link
                        href="/about#approach"
                        className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand"
                    >
                        How each part of the platform teaches
                        <span
                            aria-hidden
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                            →
                        </span>
                    </Link>
                </div>

                <p className="mt-16 text-center text-sm text-faint">
                    Built for researchers, students, and engineers in
                    computational science.
                </p>
            </Container>
        </section>
    );
}
