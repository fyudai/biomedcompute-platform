import Container from "@/components/ui/Container";
import { footerLinks } from "@/features/landing/data";

export default function Footer() {
    return (
        <footer className="border-t bg-footer">
            <Container>
                <div className="py-10 text-center">

                    <h3 className="text-lg font-semibold text-footer-text">
                        BioMedCompute Lab
                    </h3>

                    <p className="mt-2 text-footer-text/70">
                        Interactive Computational Laboratories
                        for Biomedical Research
                    </p>

                    <p className="mt-4 text-sm text-footer-text/70">
                        Currently Under Development
                    </p>

                </div>
            </Container>
        </footer>
    );
}
