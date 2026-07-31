import type { TopicCard } from "@/features/content/types";

// A pillar page is a hero plus its topics. How the pillar *teaches* is no
// longer part of this shape: all four approaches are told together in
// features/approach/data.ts, and rendered on the landing page and /about.
export interface Pillar {
    slug: string;
    eyebrow: string;
    title: string;
    description: string;
    topicsHeading: string;
    topics: TopicCard[];
}
