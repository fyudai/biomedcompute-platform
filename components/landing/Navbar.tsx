import Link from "next/link";

import Container from "@/components/ui/Container";
import MobileMenu from "@/components/landing/MobileMenu";
import PrimaryNav from "@/components/landing/PrimaryNav";
import SearchButton from "@/components/landing/SearchButton";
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
                        className="font-display text-base font-semibold whitespace-nowrap text-ink transition hover:text-brand sm:text-lg"
                    >
                        BioMedCompute Lab
                    </Link>

                    {/* Primary navigation — below lg this row is hidden and
                        MobileMenu carries the same links.

                        It used to appear at `md`, where it does not actually
                        fit: logo + five labels + the theme control need ~790px
                        and the container offers 720px at that width. The row
                        stayed on one line by wrapping the logo instead, which
                        grew the whole bar from 71px to 89px — and the navbar is
                        `fixed`, so its height is what every anchor jump has to
                        clear (`--nav-offset` in globals.css). Handing 768–1023px
                        back to the hamburger keeps the bar one constant height
                        at every width, and nothing gets clipped. */}
                    <PrimaryNav links={navLinks} />

                    <div className="flex items-center gap-2 sm:gap-3">
                        <SearchButton />
                        <ThemeSwitcher />
                        <MobileMenu links={navLinks} />
                    </div>
                </nav>
            </Container>
        </header>
    );
}
