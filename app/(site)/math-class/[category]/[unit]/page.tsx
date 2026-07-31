import { notFound } from "next/navigation";

import PageSection from "@/components/ui/PageSection";
import SidebarLayout from "@/components/ui/SidebarLayout";
import Sidebar from "@/components/math/Sidebar";
import AboutCard from "@/components/math/unit/AboutCard";
import ChapterCard from "@/components/math/unit/ChapterCard";
import SupportingMaterialCard from "@/components/math/unit/SupportCard";
import NextLearningCard from "@/components/math/unit/NextLearningCard";

import { getUnit, unitParams } from "@/features/math-content/registry";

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
    };
}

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
                <h1 className="font-display text-3xl sm:text-4xl">
                    Unit {u.unit}: {u.title}
                </h1>
                <AboutCard
                    objective={u.objective}
                    chapters={u.chapters}
                    resources={u.resources}
                />

                {/* As on the category page: the id belongs to the card, and
                    duplicating it on a wrapper made the anchor ambiguous. */}
                {u.chapters.map((chapter, index) => (
                    <ChapterCard key={chapter.id} index={index} chapter={chapter} />
                ))}

                <SupportingMaterialCard resources={u.resources} />
                <NextLearningCard />
            </SidebarLayout>
        </PageSection>
    );
}
