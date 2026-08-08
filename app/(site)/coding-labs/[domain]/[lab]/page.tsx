import { notFound } from "next/navigation";

import Breadcrumb from "@/components/ui/Breadcrumb";
import PageSection from "@/components/ui/PageSection";
import SidebarLayout from "@/components/ui/SidebarLayout";
import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";

import SectionNav from "@/components/ui/SectionNav";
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

/**
 * The valid params are fully known at build time — the registry enumerates
 * them — so a param that is not in `generateStaticParams` is not a page to
 * render on demand, it is a 404.
 *
 * This is also what makes that 404 a real page. A `notFound()` thrown from
 * inside a route renders `app/not-found.tsx` into an empty SSR shell and fills
 * it in on the client; a routing-level 404 server-renders it in full. With 217
 * planned lectures and 24 planned labs advertised in the navigation, this is
 * the site's most-visited error path, and it should not depend on JavaScript.
 */
export const dynamicParams = false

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
        <PageSection>
            <SidebarLayout
                sidebar={
                    <SectionNav
                        parent={{
                            title: found.domain.title,
                            href: found.domain.href,
                        }}
                        title={l.title}
                        sections={LAB_SECTIONS.map((section) => ({
                            id: section.id,
                            label: section.label,
                            authored: authored.has(section.id),
                        }))}
                    />
                }
            >
                {/* Title block. The breadcrumb replaces what used to be an
                    eyebrow reading "Lab 01 · Information Theory" — it says the
                    same two things, and links them. */}
                <div>
                    <Breadcrumb
                        items={[
                            { label: CTA_LABELS.codingLabs, href: CTA_ROUTES.codingLabs },
                            { label: found.domain.title, href: found.domain.href },
                            { label: `Lab ${String(l.lab).padStart(2, "0")}` },
                        ]}
                    />
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl">
                        {l.title}
                    </h1>
                    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
                        {l.summary}
                    </p>
                    {(l.level || l.language) && (
                        <div className="mt-5 flex flex-wrap gap-2 text-xs">
                            {[l.level, l.language].filter(Boolean).map((tag) => (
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
                <AlgorithmCard index={ORDER.algorithm} algorithm={l.algorithm} />
                <ImplementationCard
                    index={ORDER.implementation}
                    implementation={l.implementation}
                />
                <IntuitionCard index={ORDER.intuition} intuition={l.intuition} />
                <ExperimentCard
                    index={ORDER.experiment}
                    experiment={l.experiment}
                    labKey={`${domain}/${lab}`}
                />
                <DatasetCard index={ORDER.dataset} dataset={l.dataset} />
                <AssessmentCard index={ORDER.assessment} assessment={l.assessment} />
                <ExercisesCard index={ORDER.exercises} exercises={l.exercises} />
                <NextPathsCard
                    index={ORDER["next-paths"]}
                    nextPaths={l.nextPaths}
                />
                <ReadingCard index={ORDER.reading} reading={l.reading} />
                <NotesCard index={ORDER.notes} notes={l.notes} />
            </SidebarLayout>
        </PageSection>
    );
}
