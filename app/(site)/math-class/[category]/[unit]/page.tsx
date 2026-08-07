import { notFound } from "next/navigation";

import Breadcrumb from "@/components/ui/Breadcrumb";
import PageSection from "@/components/ui/PageSection";
import SidebarLayout from "@/components/ui/SidebarLayout";
import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";
import Sidebar from "@/components/math/Sidebar";
import OverviewCard from "@/components/math/unit/OverviewCard";
import RationaleCard from "@/components/math/unit/RationaleCard";
import SyllabusCard from "@/components/math/unit/SyllabusCard";
import ConnectionsCard from "@/components/math/unit/ConnectionsCard";
import BiomedicalCard from "@/components/math/unit/BiomedicalCard";
import SummaryCard from "@/components/math/unit/SummaryCard";
import NextPathsCard from "@/components/math/unit/NextPathsCard";
import ReadingCard from "@/components/math/unit/ReadingCard";
import NotesCard from "@/components/math/unit/NotesCard";

import { getUnit, unitParams } from "@/features/math-content/registry";
import { UNIT_SECTION_ORDER as ORDER } from "@/features/math-content/sections";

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
    return unitParams();
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ category: string; unit: string }>;
}) {
    const { category, unit } = await params;
    const found = getUnit(category, unit);
    return {
        title: found
            ? `${found.unit.title} — BioMedCompute Lab`
            : "Not Found — BioMedCompute Lab",
        description: found?.unit.objective,
    };
}

/**
 * The unit hub.
 *
 * It carries the 9 framing sections of `mathClass.md`'s 13 — the ones that are
 * about a whole topic rather than a single idea. The other 6 belong to a
 * lecture; see §2 of `docs/roadmap/mathClassDevelopment.md` for the split.
 *
 * The sidebar stays the curriculum navigator rather than becoming an in-page
 * section nav. Hub pages (category, domain, unit) carry the curriculum; leaf
 * pages (lab, and from Phase 2 lecture) carry `SectionNav`. A reader on a hub
 * is choosing where to go next, so cross-curriculum reach matters more there
 * than jumping between sections of the page they are already on.
 */
export default async function UnitPage({
    params,
}: {
    params: Promise<{ category: string; unit: string }>;
}) {
    const { category, unit } = await params;
    const found = getUnit(category, unit);
    if (!found) notFound();

    const u = found.unit;

    return (
        <PageSection>
            <SidebarLayout sidebar={<Sidebar />}>
                <div>
                    <Breadcrumb
                        items={[
                            { label: CTA_LABELS.mathClass, href: CTA_ROUTES.mathClass },
                            { label: found.category.title, href: found.category.href },
                            { label: `Unit ${u.unit}` },
                        ]}
                    />
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl">
                        Unit {u.unit}: {u.title}
                    </h1>
                </div>

                {/* The 9 sections, in the order defined by UNIT_SECTIONS */}
                <OverviewCard
                    index={ORDER.overview}
                    objective={u.objective}
                    overview={u.overview}
                />
                <RationaleCard index={ORDER.rationale} rationale={u.rationale} />
                <SyllabusCard index={ORDER.syllabus} chapters={u.chapters} />
                <ConnectionsCard
                    index={ORDER.connections}
                    connections={u.connections}
                />
                <BiomedicalCard
                    index={ORDER.biomedical}
                    biomedical={u.biomedical}
                />
                <SummaryCard index={ORDER.summary} summary={u.summary} />
                <NextPathsCard
                    index={ORDER["next-paths"]}
                    nextPaths={u.nextPaths}
                />
                <ReadingCard
                    index={ORDER.reading}
                    reading={u.resources?.reading}
                />
                <NotesCard index={ORDER.notes} notes={u.resources?.notes} />
            </SidebarLayout>
        </PageSection>
    );
}
