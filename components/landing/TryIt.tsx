import Link from "next/link";

import Container from "@/components/ui/Container";
import PythonRuntime from "@/components/coding/lab/PythonRuntime";
import HeroRunnable from "./HeroRunnable";
import { getLab } from "@/features/coding-content/registry";

/**
 * The claim, executed.
 *
 * "The Python in these labs executes in place" was a sentence a visitor had to
 * take on faith and two clicks to check. This is the same sentence with a Run
 * button under it.
 *
 * **The listing is read out of the registry, never copied here.** It is the
 * first listing of the live entropy lab — the same bytes that lab renders, the
 * same `demo`, resolved through `getLab` at build time. A landing page that
 * pasted its own copy would be advertising code that had quietly stopped
 * matching the lab it points at, and nothing would report it. If the lab or
 * that listing ever goes away, this section returns `null` and the page loses a
 * section rather than showing a lie — the same rule `LiveNow` follows.
 */

const LAB = { domain: "information-theory", lab: "entropy" } as const;
/** The listing to feature: self-contained, stdlib only, and it prints. */
const SAMPLE_ID = "entropy";

export default function TryIt() {
    const found = getLab(LAB.domain, LAB.lab);
    const sample = found?.lab.implementation?.samples.find(
        (candidate) => candidate.id === SAMPLE_ID,
    );

    // A `requires` chain would need the listings it names to be on the page
    // too; this section is one listing by construction.
    if (!found || !sample?.runnable || sample.runnable.requires?.length) {
        return null;
    }

    return (
        <section className="py-16 lg:py-20">
            <Container>
                <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
                    <div className="lg:sticky lg:top-28 lg:h-fit">
                        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                            <span className="text-brand">Build</span>
                            <span className="h-px flex-1 bg-hairline" />
                        </div>

                        <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-balance sm:text-3xl">
                            Press Run. The interpreter starts here.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-muted">
                            This is the entropy lab&rsquo;s first listing, not a
                            sample of one — plain Python, the standard
                            library&rsquo;s <code className="font-mono text-sm text-body">math</code>{" "}
                            module and nothing else. Edit it and run it again;
                            the fair coin should come back as exactly 1 bit,
                            which is the peak of the curve above.
                        </p>
                        {/* A policy, not a status. This said &ldquo;nothing has
                            loaded yet&rdquo;, which stopped being true the
                            moment anyone pressed Run — and the sentence stayed
                            on screen underneath the output. */}
                        <p className="mt-4 text-sm leading-relaxed text-faint">
                            Reading this page costs no JavaScript. Run fetches
                            the Python runtime, Edit fetches the editor, and
                            neither happens until you ask for it.
                        </p>

                        <Link
                            href={found.lab.href}
                            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand"
                        >
                            Open the whole lab
                            <span
                                aria-hidden
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </Link>
                    </div>

                    <PythonRuntime samples={[sample]}>
                        <HeroRunnable sample={sample} />
                    </PythonRuntime>
                </div>
            </Container>
        </section>
    );
}
