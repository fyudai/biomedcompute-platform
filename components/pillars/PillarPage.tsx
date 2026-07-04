import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
import { Pillar } from "@/features/pillars/types";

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

                    {/* Approach */}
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

                    {/* Topics */}
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-medium text-ink">
                            {pillar.topicsHeading}
                        </h2>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {pillar.topics.map((topic) => (
                                <div
                                    key={topic.id}
                                    className="rounded-2xl border bg-card p-6"
                                >
                                    <h3 className="text-lg font-semibold text-ink">
                                        {topic.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {topic.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
            <Footer />
        </div>
    );
}
