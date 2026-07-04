import Link from "next/link";

import Container from "@/components/ui/Container";
import { footerSections } from "@/features/landing/data";

export default function Footer() {
    return (
        <footer className="border-t bg-footer">
            <Container>
                {/* Main: brand + link columns */}
                <div className="grid gap-10 py-14 md:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <h3 className="font-display text-lg font-semibold text-footer-text">
                            BioMedCompute Lab
                        </h3>
                        <p className="mt-3 max-w-xs text-sm text-footer-text/60">
                            Building computational intuition in biomedical research.
                        </p>
                        <span className="mt-5 inline-block rounded-full border border-footer-text/20 px-3 py-1 text-xs text-footer-text/70">
                            Currently under development
                        </span>
                    </div>

                    {/* Link columns */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-footer-text/50">
                                {section.title}
                            </h4>
                            <ul className="mt-4 space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        {"external" in link && link.external ? (
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-footer-text/70 transition hover:text-footer-text"
                                            >
                                                {link.label}
                                            </a>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                className="text-sm text-footer-text/70 transition hover:text-footer-text"
                                            >
                                                {link.label}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col items-center justify-between gap-2 border-t border-footer-text/15 py-6 text-xs text-footer-text/50 sm:flex-row">
                    <span>© 2026 BioMedCompute Lab</span>
                    <span>Built for open science</span>
                </div>
            </Container>
        </footer>
    );
}
