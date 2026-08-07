import { notFound } from "next/navigation";

import Breadcrumb from "@/components/ui/Breadcrumb";
import PageSection from "@/components/ui/PageSection";
import SidebarLayout from "@/components/ui/SidebarLayout";
import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";
import Sidebar from "@/components/coding/Sidebar";
import AboutCard from "@/components/coding/domain/AboutCard";
import LabCard from "@/components/coding/domain/LabCard";

import { getDomain, domainParams } from "@/features/coding-content/registry";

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
        <PageSection>
            <SidebarLayout sidebar={<Sidebar />}>
                <div>
                    <Breadcrumb
                        items={[
                            { label: CTA_LABELS.codingLabs, href: CTA_ROUTES.codingLabs },
                            { label: found.title },
                        ]}
                    />
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl">
                        {found.title}
                    </h1>
                </div>
                <AboutCard objective={found.objective} labs={found.labs} />

                {found.labs.map((lab, index) => (
                    <LabCard key={lab.id} index={index} lab={lab} />
                ))}
            </SidebarLayout>
        </PageSection>
    );
}
