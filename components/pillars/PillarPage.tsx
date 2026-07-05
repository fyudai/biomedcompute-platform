import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
import PillarHero from "@/components/pillars/PillarHero";
import ApproachSection from "@/components/pillars/ApproachSection";
import { Pillar } from "@/features/pillars/types";

export default function PillarPage({ pillar }: { pillar: Pillar }) {
    return (
        <div>
            <Navbar />
            <section className="py-30">
                <Container>
                    {/* Hero */}
                    <PillarHero
                        eyebrow={pillar.eyebrow}
                        title={pillar.title}
                        description={pillar.description}
                    />

                    {/* Approach */}
                    <ApproachSection steps={pillar.approach} />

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
