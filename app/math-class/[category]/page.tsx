import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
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
        <div>
            <Navbar></Navbar>
            <section className="py-30">
                <Container>
                    <div className="grid grid-cols-12 gap-12">
                        {/* LEFT */}
                        <div className="col-span-3">
                            <Sidebar
                                href={found.href}
                                title={found.title}
                                units={found.units}
                            />
                        </div>

                        {/* RIGHT */}
                        <div className="col-span-9 space-y-8">
                            <h1 className="font-serif text-4xl">
                                {found.title}
                            </h1>
                            <AboutCard
                                objective={found.objective}
                                units={found.units}
                            ></AboutCard>

                            {found.units.map((unit, index) => (
                                <div key={unit.id} id={unit.id} className="scroll-mt-25">
                                    <UnitCard index={index} unit={unit}></UnitCard>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
            <Footer></Footer>
        </div>
    );
}
