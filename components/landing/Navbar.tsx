import Link from "next/link";

import Container from "@/components/ui/Container";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { navLinks } from "@/features/landing/data";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b bg-card/80 backdrop-blur">
            <Container>
                <nav className="flex items-center justify-between py-5">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="font-display text-lg font-semibold text-ink transition hover:text-brand"
                    >
                        BioMedCompute Lab
                    </Link>

                    {/* Primary navigation */}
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

                    {/* Search + theme */}
                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            placeholder="Search laboratories..."
                            className="hidden border rounded-md px-3 py-2 bg-card sm:block"
                        />
                        <ThemeSwitcher />
                    </div>
                </nav>
            </Container>
        </header>
    );
}
