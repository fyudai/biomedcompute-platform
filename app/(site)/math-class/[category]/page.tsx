import { notFound } from "next/navigation";

import PageSection from "@/components/ui/PageSection";
import SidebarLayout from "@/components/ui/SidebarLayout";
import Sidebar from "@/components/math/Sidebar";
import AboutCard from "@/components/math/framework/AboutCard";
import UnitCard from "@/components/math/framework/UnitCard";

import { getCategory, categoryParams } from "@/features/math-content/registry";

export function generateStaticParams() {
    return categoryParams();
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ category: string }>;
}) {
    const { category } = await params;
    const found = getCategory(category);
    return {
        title: found
            ? `${found.title} — BioMedCompute Lab`
            : "Not Found — BioMedCompute Lab",
    };
}

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ category: string }>;
}) {
    const { category } = await params;
    const found = getCategory(category);
    if (!found) notFound();

    return (
        <PageSection>
            <SidebarLayout sidebar={<Sidebar />}>
                <h1 className="font-display text-3xl sm:text-4xl">
                    {found.title}
                </h1>
                <AboutCard objective={found.objective} units={found.units} />

                {found.units.map((unit, index) => (
                    <div key={unit.id} id={unit.id} className="scroll-mt-25">
                        <UnitCard index={index} unit={unit} />
                    </div>
                ))}
            </SidebarLayout>
        </PageSection>
    );
}
