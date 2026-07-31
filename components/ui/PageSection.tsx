import type { ReactNode } from "react";

import Container from "@/components/ui/Container";

/**
 * The standard page body: vertical rhythm plus the shared container.
 *
 * The top padding has to clear the fixed navbar, which is why it is larger
 * than the bottom on small screens — 120px of air above the heading is a lot
 * of a 700px-tall phone viewport, so the desktop spacing only arrives at `lg`.
 */
export default function PageSection({ children }: { children: ReactNode }) {
    return (
        <section className="pt-24 pb-16 lg:pt-30 lg:pb-24">
            <Container>{children}</Container>
        </section>
    );
}
