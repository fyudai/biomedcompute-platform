import type { Metadata } from "next";

import PageSection from "@/components/ui/PageSection";
import MathClassHero from "@/components/math/MathClassHero";
import MathCurriculumSection from "@/components/math/MathCurriculumSection";

export const metadata: Metadata = {
    title: "Math Class — BioMedCompute Lab",
    description:
        "Develop the mathematical intuition behind modern computational biomedical science — every concept tied to the algorithms and biomedical problems it powers.",
};

export default function MathClassPage() {
    return (
        <PageSection>
            {/* Hero */}
            <MathClassHero />

            {/* Curriculum */}
            <MathCurriculumSection />
        </PageSection>
    );
}