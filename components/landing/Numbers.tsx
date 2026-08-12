import Container from "@/components/ui/Container";
import { curriculum, platformFacts } from "@/features/landing/data";

/**
 * What the platform is, in numbers it can prove.
 *
 * The audience here is researchers, and the page's strongest claims — from
 * scratch, no libraries, reproducible, runs in the browser — were all made in
 * adjectives. Every figure below is counted out of the content registries at
 * build time, so none of them can drift away from the thing it describes, and
 * the two that would flatter the platform most (a test count, a user count) are
 * not here because this page cannot derive either one.
 *
 * The last cell is deliberately a denominator. `LiveNow` already refuses to
 * round its own scale up, and a stat band that quietly dropped the 23 unbuilt
 * labs would undo that two sections later.
 */

const facts = [
    {
        value: platformFacts.liveLabs,
        label: "labs you can open and run",
        detail: `of ${curriculum.codingLabs} mapped across ${curriculum.codingDomains} domains`,
    },
    {
        value: platformFacts.runnableListings,
        label: "executable listings",
        detail: "plain Python, standard library only",
    },
    {
        value: platformFacts.liveExperiments,
        label: "interactive experiments",
        detail: "checked against closed-form expectations",
    },
    {
        value: platformFacts.sectionsPerLab,
        label: "sections in every lab",
        detail: "authored or labelled blank — never quietly absent",
    },
];

export default function Numbers() {
    return (
        <section className="py-12 lg:py-16">
            <Container>
                <dl className="grid gap-8 border-y border-hairline py-10 sm:grid-cols-2 lg:grid-cols-4">
                    {facts.map((fact) => (
                        <div key={fact.label}>
                            <dt className="font-display text-4xl font-medium tabular-nums text-brand">
                                {fact.value}
                            </dt>
                            <dd className="mt-2 text-sm font-medium text-ink">
                                {fact.label}
                                <span className="mt-1 block text-sm font-normal leading-relaxed text-faint">
                                    {fact.detail}
                                </span>
                            </dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-6 text-sm leading-relaxed text-muted">
                    No backend and no accounts: every page is prerendered and
                    the Python runs in your browser. The mathematics is mapped
                    to{" "}
                    <span className="tabular-nums text-ink">
                        {platformFacts.mathLecturesMapped}
                    </span>{" "}
                    lectures across{" "}
                    <span className="tabular-nums text-ink">
                        {curriculum.mathUnits}
                    </span>{" "}
                    units, of which{" "}
                    <span className="tabular-nums text-ink">
                        {platformFacts.mathLectures}
                    </span>{" "}
                    are authored so far — each one cross-linked to the lab that
                    implements it.
                </p>
            </Container>
        </section>
    );
}
