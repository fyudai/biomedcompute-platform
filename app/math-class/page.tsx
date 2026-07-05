import Container from "@/components/ui/Container"
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import MathClassHero from "@/components/math/MathClassHero";
import ApproachSection from "@/components/pillars/ApproachSection";
import MathCurriculumSection from "@/components/math/MathCurriculumSection";
import { mathApproach } from "@/features/math-content/data";

export default function MathClassPage() {
    return (
        <div>
            <Navbar></Navbar>
            <section className="py-30">
                <Container>
                    {/* Hero */}
                    <MathClassHero />

                    {/* Approach */}
                    <ApproachSection steps={mathApproach} />

                    {/* Curriculum */}
                    <MathCurriculumSection />

                </Container>
            </section>
            <Footer></Footer>
        </div>

    );
}