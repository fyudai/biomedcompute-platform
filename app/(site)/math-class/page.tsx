import PageSection from "@/components/ui/PageSection";
import MathClassHero from "@/components/math/MathClassHero";
import MathCurriculumSection from "@/components/math/MathCurriculumSection";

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