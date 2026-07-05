import Container from "@/components/ui/Container"
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import MathClassHero from "@/components/math/MathClassHero";
import MathApproachSection from "@/components/math/MathApproachSection";
import MathCurriculumSection from "@/components/math/MathCurriculumSection";

export default function MathClassPage() {
    return (
        <div>
            <Navbar></Navbar>
            <section className="py-30">
                <Container>
                    {/* Hero */}
                    <MathClassHero />

                    {/* Approach */}
                    <MathApproachSection />

                    {/* Curriculum */}
                    <MathCurriculumSection />

                </Container>
            </section>
            <Footer></Footer>
        </div>

    );
}