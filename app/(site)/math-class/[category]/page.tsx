import { notFound } from "next/navigation";

import Breadcrumb from "@/components/ui/Breadcrumb";
import PageSection from "@/components/ui/PageSection";
import SidebarLayout from "@/components/ui/SidebarLayout";
import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";
import Sidebar from "@/components/math/Sidebar";
import AboutCard from "@/components/math/framework/AboutCard";
import UnitCard from "@/components/math/framework/UnitCard";

import { getCategory, categoryParams } from "@/features/math-content/registry";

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
                <div>
                    <Breadcrumb
                        items={[
                            { label: CTA_LABELS.mathClass, href: CTA_ROUTES.mathClass },
                            { label: found.title },
                        ]}
                    />
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl">
                        {found.title}
                    </h1>
                </div>
                <AboutCard objective={found.objective} units={found.units} />

                {/* The anchor target is the card's own <section id>, not a
                    wrapper — two elements carrying the same id is invalid, and
                    it made which one "#linear-algebra" meant depend on
                    document order. */}
                {found.units.map((unit, index) => (
                    <UnitCard key={unit.id} index={index} unit={unit} />
                ))}
            </SidebarLayout>
        </PageSection>
    );
}
