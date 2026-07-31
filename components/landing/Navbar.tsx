import Link from "next/link";

import Container from "@/components/ui/Container";
import MobileMenu from "@/components/landing/MobileMenu";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { navLinks } from "@/features/landing/data";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b bg-card/80 backdrop-blur">
            <Container>
                <nav
                    aria-label="Primary"
                    className="flex items-center justify-between gap-4 py-4 lg:py-5"
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        className="font-display text-base font-semibold text-ink transition hover:text-brand sm:text-lg"
                    >
                        BioMedCompute Lab
                    </Link>

                    {/* Primary navigation — below md this row is hidden and
                        MobileMenu carries the same links. */}
                    <ul className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className="text-sm text-body transition hover:text-brand"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <ThemeSwitcher />
                        <MobileMenu links={navLinks} />
                    </div>
                </nav>
            </Container>
        </header>
    );
}
