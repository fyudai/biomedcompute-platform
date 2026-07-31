import Hero from "@/components/landing/Hero";
import LiveNow from "@/components/landing/LiveNow";
import FrameworkSection from "@/components/landing/FrameworkSection";
import Vision from "@/components/landing/Vision";

import { frameworks } from "@/features/landing/data";

export default function Home() {
  return (
    <>
      <Hero />
      {/* What is built comes before what is planned: the frameworks below
          describe the whole curriculum, most of which is still scope. */}
      <LiveNow />
      {frameworks.map((framework) => (
        <FrameworkSection
          key={framework.id}
          titles={framework.titles}
          description={framework.description}
          href={framework.href}
          items={framework.items}
          reverse={framework.reverse}
        />
      ))}
      <Vision />
    </>
  );
}
