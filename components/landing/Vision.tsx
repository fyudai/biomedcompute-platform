import Container from "@/components/ui/Container";
import ApproachGroups from "@/components/approach/ApproachGroups";

export default function Vision() {
    return (
        <section id="vision" className="scroll-mt-24 py-20 lg:py-28">
            <Container>
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
                        Our Vision
                    </h2>
                    <p className="mt-8 text-lg text-body leading-relaxed">
                        BioMedCompute Lab aims to bridge the gap between mathematical theory
                        and real-world biomedical research by providing interactive computational
                        laboratories where users develop intuition through implementation and experimentation.
                    </p>
                    <p className="mt-6 text-base text-muted leading-relaxed">
                        Instead of passive learning, we focus on active construction of knowledge —
                        encouraging users to understand underlying principles, build algorithms
                        from scratch, and explore complex biological systems through computation.
                    </p>
                </div>

                {/* How that vision plays out in each pillar. */}
                <div className="mt-16 mx-auto max-w-5xl">
                    <ApproachGroups />
                </div>

                <p className="mt-12 text-center text-sm text-faint">
                    Built for researchers, students, and engineers in computational science.
                </p>
            </Container>
        </section>
    );
}
