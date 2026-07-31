import { notFound } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import Container from "@/components/ui/Container";
import Sidebar from "@/components/coding/Sidebar";
import AboutCard from "@/components/coding/domain/AboutCard";
import LabCard from "@/components/coding/domain/LabCard";

import { getDomain, domainParams } from "@/features/coding-content/registry";

export function generateStaticParams() {
    return domainParams();
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ domain: string }>;
}) {
    const { domain } = await params;
    const found = getDomain(domain);
    return {
        title: found
            ? `${found.title} — BioMedCompute Lab`
            : "Not Found — BioMedCompute Lab",
        description: found?.description,
    };
}

export default async function DomainPage({
    params,
}: {
    params: Promise<{ domain: string }>;
}) {
    const { domain } = await params;
    const found = getDomain(domain);
    if (!found) notFound();

    return (
        <div>
            <Navbar></Navbar>
            <section className="py-30">
                <Container>
                    <div className="grid grid-cols-12 gap-12">
                        {/* LEFT */}
                        <div className="col-span-3">
                            <Sidebar />
                        </div>

                        {/* RIGHT */}
                        <div className="col-span-9 space-y-8">
                            <h1 className="font-display text-4xl">{found.title}</h1>
                            <AboutCard
                                objective={found.objective}
                                labs={found.labs}
                            ></AboutCard>

                            {found.labs.map((lab, index) => (
                                <LabCard key={lab.id} index={index} lab={lab}></LabCard>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
            <Footer></Footer>
        </div>
    );
}
