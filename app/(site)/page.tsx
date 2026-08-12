import Hero from "@/components/landing/Hero";
import TryIt from "@/components/landing/TryIt";
import LiveNow from "@/components/landing/LiveNow";
import FrameworkSection from "@/components/landing/FrameworkSection";
import ComingNext from "@/components/landing/ComingNext";
import Numbers from "@/components/landing/Numbers";
import Vision from "@/components/landing/Vision";

import { builtFrameworks } from "@/features/landing/data";

/**
 * Show it, then say it, and say each thing once.
 *
 * The order is the platform's own arc: the hero draws the function, `TryIt`
 * runs the code that computes it, `LiveNow` says what else is finished, and
 * only then does the page describe the curriculum. It used to open with three
 * descriptions of the same four pillars and reach something executable on the
 * fifth screen, if at all.
 *
 * Only the built pillars get a framework section. The other two are named once
 * by `ComingNext`, which is the whole of the de-duplication: four pillars,
 * mentioned once each, weighted by whether they exist.
 */
export default function Home() {
    return (
        <>
            <Hero />
            <TryIt />
            <LiveNow />
            {builtFrameworks.map((framework) => (
                <FrameworkSection
                    key={framework.id}
                    titles={framework.titles}
                    description={framework.description}
                    href={framework.href}
                    items={framework.items}
                    reverse={framework.reverse}
                />
            ))}
            <ComingNext />
            <Numbers />
            <Vision />
        </>
    );
}
