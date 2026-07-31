import type { TopicCard } from "@/features/content/types";

export interface ApproachStep {
    title: string;
    description: string;
}

export interface Pillar {
    slug: string;
    eyebrow: string;
    title: string;
    description: string;
    /**
     * Omitted by pillars whose approach is presented on the landing page and
     * /about instead (see features/approach/data.ts). PillarPage renders the
     * section only when it is present.
     */
    approach?: ApproachStep[];
    topicsHeading: string;
    topics: TopicCard[];
}
