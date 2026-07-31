import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";

import SectionNav from "@/components/coding/lab/SectionNav";
import OverviewCard from "@/components/coding/lab/OverviewCard";
import ProblemCard from "@/components/coding/lab/ProblemCard";
import MathReviewCard from "@/components/coding/lab/MathReviewCard";
import AlgorithmCard from "@/components/coding/lab/AlgorithmCard";
import ImplementationCard from "@/components/coding/lab/ImplementationCard";
import IntuitionCard from "@/components/coding/lab/IntuitionCard";
import ExperimentCard from "@/components/coding/lab/ExperimentCard";
import DatasetCard from "@/components/coding/lab/DatasetCard";
import AssessmentCard from "@/components/coding/lab/AssessmentCard";
import ExercisesCard from "@/components/coding/lab/ExercisesCard";
import NextPathsCard from "@/components/coding/lab/NextPathsCard";
import ReadingCard from "@/components/coding/lab/ReadingCard";
import NotesCard from "@/components/coding/lab/NotesCard";

import { getLab, labParams } from "@/features/coding-content/registry";
import { authoredSections, LAB_SECTIONS } from "@/features/coding-content/sections";

export function generateStaticParams() {
    return labParams();
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ domain: string; lab: string }>;
}) {
    const { domain, lab } = await params;
    const found = getLab(domain, lab);
    return {
        title: found
            ? `${found.lab.title} — BioMedCompute Lab`
            : "Not Found — BioMedCompute Lab",
        description: found?.lab.summary,
    };
}

// Section ordering comes from LAB_SECTIONS so the numbering on the cards, the
// numbering in the nav, and the anchor ids can never disagree.
const ORDER: Record<string, number> = Object.fromEntries(
    LAB_SECTIONS.map((section, index) => [section.id, index]),
);

export default async function LabPage({
    params,
}: {
    params: Promise<{ domain: string; lab: string }>;
}) {
    const { domain, lab } = await params;
    const found = getLab(domain, lab);
    if (!found) notFound();

    const l = found.lab;
    const authored = authoredSections(l);

    return (
        <div>
            <Navbar></Navbar>
            <section className="py-30">
                <Container>
                    <div className="grid grid-cols-12 gap-12">
                        {/* LEFT */}
                        <div className="col-span-3">
                            <SectionNav
                                domain={{
                                    title: found.domain.title,
                                    href: found.domain.href,
                                }}
                                labTitle={l.title}
                                sections={LAB_SECTIONS.map((section) => ({
                                    id: section.id,
                                    label: section.label,
                                    authored: authored.has(section.id),
                                }))}
                            />
                        </div>

                        {/* RIGHT */}
                        <div className="col-span-9 space-y-8">
                            {/* Title block */}
                            <div>
                                <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                                    <span className="tabular-nums text-brand">
                                        Lab {String(l.lab).padStart(2, "0")}
                                    </span>
                                    <span className="text-faint">
                                        {found.domain.title}
                                    </span>
                                </div>
                                <h1 className="mt-4 font-display text-4xl">
                                    {l.title}
                                </h1>
                                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
                                    {l.summary}
                                </p>
                                {(l.level || l.language) && (
                                    <div className="mt-5 flex flex-wrap gap-2 text-xs">
                                        {[l.level, l.language]
                                            .filter(Boolean)
                                            .map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                    </div>
                                )}
                            </div>

                            {/* The 13 sections, in the order defined by LAB_SECTIONS */}
                            <OverviewCard index={ORDER.overview} overview={l.overview} />
                            <ProblemCard index={ORDER.problem} problem={l.problem} />
                            <MathReviewCard
                                index={ORDER["math-review"]}
                                mathReview={l.mathReview}
                            />
                            <AlgorithmCard
                                index={ORDER.algorithm}
                                algorithm={l.algorithm}
                            />
                            <ImplementationCard
                                index={ORDER.implementation}
                                implementation={l.implementation}
                            />
                            <IntuitionCard
                                index={ORDER.intuition}
                                intuition={l.intuition}
                            />
                            <ExperimentCard
                                index={ORDER.experiment}
                                experiment={l.experiment}
                            />
                            <DatasetCard index={ORDER.dataset} dataset={l.dataset} />
                            <AssessmentCard
                                index={ORDER.assessment}
                                assessment={l.assessment}
                            />
                            <ExercisesCard
                                index={ORDER.exercises}
                                exercises={l.exercises}
                            />
                            <NextPathsCard
                                index={ORDER["next-paths"]}
                                nextPaths={l.nextPaths}
                            />
                            <ReadingCard index={ORDER.reading} reading={l.reading} />
                            <NotesCard index={ORDER.notes} notes={l.notes} />
                        </div>
                    </div>
                </Container>
            </section>
            <Footer></Footer>
        </div>
    );
}
