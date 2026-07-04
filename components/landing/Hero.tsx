import Container from "@/components/ui/Container";
import { CTAButtons } from "@/features/landing/data";

import Link from "next/link";

export default function Hero() {
    return (
        <section className="min-h-[80vh] flex items-center pt-30">
            <Container>
                {/* Main text */}
                <div className="text-center">
                    <h1 className="font-display text-6xl md:text-7xl/25 font-medium tracking-tight">
                        Building Computational Intuition
                        <br />
                        <span className="text-muted">
                            in Biomedical Research
                        </span>
                    </h1>
                    <br />
                    <p className="text-lg">
                        BioMedCompute Lab is a living computational platform that combines mathematical learning, algorithm implementation, real-world biomedical research applications, and frontier scientific discovery in one unified ecosystem.
                    </p>
                </div>

                {/* CTA buttons */}
                <div className="grid grid-cols-1 gap-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
                    {CTAButtons.map((cta) => (
                        <Link key={cta.id} href={cta.href} className="p-1">
                            <div className="
                                    w-full
                                    rounded-2xl
                                    border
                                    bg-card
                                    p-6
                                    text-left
                                    transition
                                    hover:bg-brand-soft
                                    min-h-[180px]
                                    h-full"
                            >
                                <h3 className="text-lg font-semibold">
                                    {cta.title}
                                </h3>
                                <p className="mt-3 text-sm text-muted">
                                    {cta.description}
                                </p>
                                <div className="mt-6 text-sm font-medium">
                                    Explore →
                                </div>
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