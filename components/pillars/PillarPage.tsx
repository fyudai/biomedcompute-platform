import Link from "next/link";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
import { Pillar } from "@/features/pillars/types";
import type { TopicCard } from "@/features/content/types";

// A topic becomes a link only once its route exists (status "available"),
// so pillars can list planned scope without dead-ending the visitor.
function TopicTile({ topic }: { topic: TopicCard }) {
    const body = (
        <>
            <h3 className="text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                {topic.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
                {topic.description}
            </p>
        </>
    );

    if (topic.status !== "available") {
        return <div className="rounded-2xl border bg-card p-6">{body}</div>;
    }

    return (
        <Link
            href={topic.href}
            className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand/5"
        >
            {/* Accent bar that fills in on hover */}
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
            {body}
            <span
                aria-hidden
                className="mt-4 inline-block text-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
            >
                →
            </span>
        </Link>
    );
}

export default function PillarPage({ pillar }: { pillar: Pillar }) {
    return (
        <div>
            <Navbar />
            <section className="py-30">
                <Container>
                    {/* Hero */}
                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                            {pillar.eyebrow}
                        </p>
                        <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ink text-balance">
                            {pillar.title}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-muted">
                            {pillar.description}
                        </p>
                        <span className="mt-6 inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-brand">
                            In active development
                        </span>
                    </div>

                    {/* Approach — only for pillars that still carry one of
                        their own; Math Class and Coding Labs present theirs on
                        the landing page and /about instead. */}
                    {pillar.approach && (
                        <div className="mt-20">
                            <h2 className="font-display text-2xl font-medium text-ink">
                                The approach
                            </h2>
                            <div className="mt-8 grid gap-6 md:grid-cols-3">
                                {pillar.approach.map((step, index) => (
                                    <div
                                        key={step.title}
                                        className="rounded-2xl border bg-card p-6"
                                    >
                                        <div className="text-sm font-semibold tabular-nums text-brand">
                                            0{index + 1}
                                        </div>
                                        <h3 className="mt-3 text-lg font-semibold text-ink">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-muted">
                                            {step.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Topics */}
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-medium text-ink">
                            {pillar.topicsHeading}
                        </h2>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {pillar.topics.map((topic) => (
                                <TopicTile key={topic.id} topic={topic} />
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
            <Footer />
        </div>
    );
}
