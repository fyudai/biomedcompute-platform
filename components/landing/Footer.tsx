import Link from "next/link";

import Container from "@/components/ui/Container";
import { footerSections } from "@/features/landing/data";
import { DEVELOPMENT_STATUS } from "@/lib/site";

// Stamped when the site is built, not when it is viewed — every page here is
// prerendered, so there is no request-time to read. It refreshes on each
// deploy, which is the most a static build can honestly promise.
const buildYear = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="border-t bg-footer">
            <Container>
                {/* Main: brand + link columns. One track per child — keep the
                    count in step with `footerSections`, or the row either
                    wraps a column onto its own line or leaves an empty track. */}
                <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <h3 className="font-display text-lg font-semibold text-footer-text">
                            BioMedCompute Lab
                        </h3>
                        <p className="mt-3 max-w-xs text-sm text-footer-text/60">
                            Building computational intuition in biomedical research.
                        </p>
                        {/* The same sentence the light-surface StatusBadge
                            carries, in the footer palette. */}
                        <span className="mt-5 inline-block rounded-full border border-footer-text/20 px-3 py-1 text-xs text-footer-text/70">
                            {DEVELOPMENT_STATUS}
                        </span>
                    </div>

                    {/* Link columns */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-footer-text/50">
                                {/* A column that indexes a page links to it —
                                    the heading is the most obvious way in. */}
                                {section.href ? (
                                    <Link
                                        href={section.href}
                                        className="transition hover:text-footer-text"
                                    >
                                        {section.title}
                                    </Link>
                                ) : (
                                    section.title
                                )}
                            </h4>
                            <ul className="mt-4 space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        {link.external ? (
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
                    <span>© {buildYear} BioMedCompute Lab</span>
                    <span>Built for open science</span>
                </div>
            </Container>
        </footer>
    );
}
