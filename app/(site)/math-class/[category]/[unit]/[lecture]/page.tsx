import { notFound } from "next/navigation";

import Breadcrumb from "@/components/ui/Breadcrumb";
import PageSection from "@/components/ui/PageSection";
import SectionNav from "@/components/ui/SectionNav";
import SidebarLayout from "@/components/ui/SidebarLayout";
import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";
import FoundationsCard from "@/components/math/lecture/FoundationsCard";
import IntuitionCard from "@/components/math/lecture/IntuitionCard";
import VisualCard from "@/components/math/lecture/VisualCard";
import DerivationCard from "@/components/math/lecture/DerivationCard";
import KeyIdeasCard from "@/components/math/lecture/KeyIdeasCard";
import ExercisesCard from "@/components/math/lecture/ExercisesCard";
import LectureNav from "@/components/math/lecture/LectureNav";

import {
    adjacentLectures,
    getLecture,
    lectureParams,
} from "@/features/math-content/registry";
import {
    authoredLectureSections,
    LECTURE_SECTIONS,
    LECTURE_SECTION_ORDER as ORDER,
} from "@/features/math-content/sections";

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
    return lectureParams();
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ category: string; unit: string; lecture: string }>;
}) {
    const { category, unit, lecture } = await params;
    const found = getLecture(category, unit, lecture);
    return {
        title: found
            ? `${found.lecture.title} — ${found.unit.title} — BioMedCompute Lab`
            : "Not Found — BioMedCompute Lab",
        description: found?.lecture.summary,
    };
}

/**
 * A lecture: one idea, in six sections.
 *
 * This is a leaf, so the sidebar is the in-page `SectionNav` rather than the
 * curriculum navigator — the rule set out on the unit page, where hubs carry
 * the curriculum and leaves carry their own sections. The way back to the rest
 * of the curriculum is the nav's parent link, the breadcrumb, and `LectureNav`
 * at the foot.
 *
 * Only `status: "available"` lectures resolve (see `getLecture`), so the 217
 * planned ones 404 rather than rendering six empty sections.
 */
export default async function LecturePage({
    params,
}: {
    params: Promise<{ category: string; unit: string; lecture: string }>;
}) {
    const { category, unit, lecture } = await params;
    const found = getLecture(category, unit, lecture);
    if (!found) notFound();

    const l = found.lecture;
    const authored = authoredLectureSections(l);
    const { prev, next } = adjacentLectures(found.unit, l.id);

    return (
        <PageSection>
            <SidebarLayout
                sidebar={
                    <SectionNav
                        parent={{
                            title: found.unit.title,
                            href: found.unit.href,
                        }}
                        title={l.title}
                        sections={LECTURE_SECTIONS.map((section) => ({
                            id: section.id,
                            label: section.label,
                            authored: authored.has(section.id),
                        }))}
                    />
                }
            >
                <div>
                    <Breadcrumb
                        items={[
                            { label: CTA_LABELS.mathClass, href: CTA_ROUTES.mathClass },
                            {
                                label: found.category.title,
                                href: found.category.href,
                            },
                            { label: found.unit.title, href: found.unit.href },
                            { label: `Lecture ${String(l.lecture).padStart(2, "0")}` },
                        ]}
                    />
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl">
                        {l.title}
                    </h1>
                    {l.summary && (
                        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
                            {l.summary}
                        </p>
                    )}
                    {/* The chapter is not in the URL, so it is said here. */}
                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                        {found.chapter.title}
                    </p>
                </div>

                {/* The 6 sections, in the order defined by LECTURE_SECTIONS */}
                <FoundationsCard
                    index={ORDER.foundations}
                    foundations={l.foundations}
                />
                <IntuitionCard index={ORDER.intuition} intuition={l.intuition} />
                <VisualCard index={ORDER.visual} visual={l.visual} />
                <DerivationCard
                    index={ORDER.derivation}
                    derivation={l.derivation}
                />
                <KeyIdeasCard index={ORDER["key-ideas"]} keyIdeas={l.keyIdeas} />
                <ExercisesCard
                    index={ORDER.exercises}
                    exercises={l.exercises}
                />

                <LectureNav unit={found.unit} prev={prev} next={next} />
            </SidebarLayout>
        </PageSection>
    );
}
