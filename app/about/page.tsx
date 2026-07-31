import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
import ApproachGroups from "@/components/approach/ApproachGroups";

import {
    aboutDomains,
    aboutIntro,
    aboutPaths,
    designPrinciples,
    learningStages,
} from "@/features/about/data";

export const metadata: Metadata = {
    title: "About — BioMedCompute Lab",
    description: aboutIntro.lead,
};

export default function About() {
    return (
        <div>
            <Navbar />
            <section className="py-30">
                <Container>
                    {/* Hero */}
                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                            {aboutIntro.eyebrow}
                        </p>
                        <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ink text-balance">
                            {aboutIntro.title}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-muted">
                            {aboutIntro.lead}
                        </p>
                    </div>

                    {/* Why it exists */}
                    <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                        <div className="max-w-3xl space-y-6">
                            {aboutIntro.body.map((paragraph) => (
                                <p
                                    key={paragraph.slice(0, 32)}
                                    className="text-base leading-relaxed text-body"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        <div className="rounded-2xl border bg-card p-6">
                            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
                                Computational domains
                            </h2>
                            <ul className="mt-4 space-y-2.5">
                                {aboutDomains.map((domain) => (
                                    <li
                                        key={domain}
                                        className="flex items-start gap-2.5 text-sm text-muted"
                                    >
                                        <span
                                            aria-hidden
                                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                                        />
                                        {domain}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* The three-stage framework */}
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-medium text-ink">
                            How the platform is structured
                        </h2>
                        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
                            Every lab moves through the same three stages —
                            designed to mirror how scientists and engineers
                            develop computational intuition in real research
                            environments.
                        </p>
                        <div className="mt-8 grid gap-6 md:grid-cols-3">
                            {learningStages.map((stage, index) => (
                                <div
                                    key={stage.id}
                                    className="rounded-2xl border bg-card p-6"
                                >
                                    <div className="text-sm font-semibold tabular-nums text-brand">
                                        0{index + 1}
                                    </div>
                                    <h3 className="mt-3 text-lg font-semibold text-ink">
                                        {stage.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {stage.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* How each pillar teaches */}
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-medium text-ink">
                            The approach, pillar by pillar
                        </h2>
                        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
                            Those three stages take a different shape in each
                            part of the platform.
                        </p>
                        <div className="mt-8">
                            <ApproachGroups />
                        </div>
                    </div>

                    {/* Design principles */}
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-medium text-ink">
                            Design principles
                        </h2>
                        <div className="mt-8 grid gap-6 sm:grid-cols-2">
                            {designPrinciples.map((principle) => (
                                <div
                                    key={principle.title}
                                    className="rounded-2xl border bg-card p-6"
                                >
                                    <h3 className="text-lg font-semibold text-ink">
                                        {principle.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {principle.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Where to start */}
                    <div className="mt-20">
                        <h2 className="font-display text-2xl font-medium text-ink">
                            Where to start
                        </h2>
                        <div className="mt-8 grid gap-6 md:grid-cols-2">
                            {aboutPaths.map((path) => (
                                <Link
                                    key={path.id}
                                    href={path.href}
                                    className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand/5"
                                >
                                    {/* Accent bar that fills in on hover */}
                                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
                                    <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                                        {path.kicker}
                                    </p>
                                    <h3 className="mt-3 text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                                        {path.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {path.description}
                                    </p>
                                    <span
                                        aria-hidden
                                        className="mt-4 inline-block text-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                                    >
                                        →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
            <Footer />
        </div>
    );
}
