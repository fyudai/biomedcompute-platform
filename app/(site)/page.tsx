import Hero from "@/components/landing/Hero";
import FrameworkSection from "@/components/landing/FrameworkSection";
import Vision from "@/components/landing/Vision";

import { frameworks } from "@/features/landing/data";

export default function Home() {
  return (
    <>
      <Hero />
      {frameworks.map((framework) => (
        <FrameworkSection
          key={framework.id}
          titles={framework.titles}
          description={framework.description}
          items={framework.items}
          reverse={framework.reverse}
        />
      ))}
      <Vision />
    </>
  );
}
