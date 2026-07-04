import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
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

    const { category: cat, unit: u } = found;

    return (
        <div>
            <Navbar></Navbar>
            <section className="py-30">
                <Container>
                    <div className="grid grid-cols-12 gap-12">
                        {/* LEFT */}
                        <div className="col-span-3">
                            <Sidebar
                                href={cat.href}
                                title={cat.title}
                                units={cat.units}
                            />
                        </div>

                        {/* RIGHT */}
                        <div className="col-span-9 space-y-8">
                            <h1 className="font-serif text-4xl">
                                Unit {u.unit}: {u.title}
                            </h1>
                            <AboutCard
                                objective={u.objective}
                                chapters={u.chapters}
                                resources={u.resources}
                            ></AboutCard>

                            {u.chapters.map((chapter, index) => (
                                <div key={chapter.id} id={chapter.id} className="scroll-mt-25">
                                    <ChapterCard index={index} chapter={chapter}></ChapterCard>
                                </div>
                            ))}

                            <SupportingMaterialCard resources={u.resources} />
                            <NextLearningCard />
                        </div>
                    </div>
                </Container>
            </section>
            <Footer></Footer>
        </div>
    );
}
