import Link from "next/link";

import Container from "@/components/ui/Container";
import FigureStack from "@/components/landing/FigureStack";
import FigureView from "@/components/ui/figure";
import StatusBadge from "@/components/ui/StatusBadge";
import { heroFigures } from "@/features/landing/figure";
import { CTA_ROUTES } from "@/features/navigation/route";

/**
 * The fold.
 *
 * Two things changed here, and they are the same change. It used to open with
 * a headline, a paragraph, and a four-card grid naming the four pillars — and
 * those four pillars were then named again by the framework sections and a
 * third time by the approach cards, three passes over one list before a
 * visitor saw anything the platform actually does. The cards are gone; the
 * pillars are named once, further down, where their curriculum is.
 *
 * What takes the space is a real figure. It is server-rendered SVG through the
 * same `FigureView` the lectures use, so the fold still costs no JavaScript,
 * and it is the exact function the runnable listing below computes — the two
 * halves of "Understand → Build" put next to each other rather than described.
 */
export default function Hero() {
    return (
        <section className="pt-28 pb-8 lg:pt-32">
            <Container>
                {/* `min-w-0` on both columns, and it is load-bearing rather
                    than defensive. A grid item's automatic minimum size is its
                    *content's* minimum, and `Figure` gives its svg
                    `min-w-[420px]` so a plot never collapses into an unreadable
                    sliver. Without this the figure column refuses to go below
                    420px, the single-column mobile track inherits that floor,
                    and the whole page — headline and buttons included — scrolls
                    sideways at 390px. The figure's own `overflow-x-auto` is
                    what handles the narrow case, and it only gets the chance
                    once the column is allowed to be narrower than its child. */}
                <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
                    <div className="min-w-0">
                        <h1 className="font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl/[1.1]">
                            Building Computational Intuition{" "}
                            <span className="text-muted">
                                in Biomedical Research
                            </span>
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                            Derive the mathematics, implement the method from
                            scratch, and run it in the browser — no installs, no
                            notebooks, and no library hiding the part that
                            matters.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href={CTA_ROUTES.codingLabs}
                                className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                            >
                                Open a coding lab
                                <span
                                    aria-hidden
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                >
                                    →
                                </span>
                            </Link>
                            <Link
                                href={CTA_ROUTES.mathClass}
                                className="inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                            >
                                Start with the mathematics
                            </Link>
                        </div>

                        <div className="mt-8">
                            <StatusBadge />
                        </div>
                    </div>

                    {/* Each figure carries its own caption, so none of them is
                        introduced twice. The figures are rendered here, on the
                        server, and handed to the stack as children — the client
                        component switches between them and draws none of them. */}
                    <div className="min-w-0 lg:pl-4">
                        <FigureStack
                            items={heroFigures.map((figure) => ({
                                id: figure.id,
                                label: figure.label,
                                source: figure.source,
                                figure: (
                                    <FigureView
                                        id={`hero-${figure.id}`}
                                        spec={figure.spec}
                                    />
                                ),
                            }))}
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}
