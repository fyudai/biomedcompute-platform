import { TopicCard } from "@/features/content/types";

export interface ApproachStep {
    title: string;
    description: string;
}

export interface Pillar {
    slug: string;
    eyebrow: string;
    title: string;
    description: string;
    approach: ApproachStep[];
    topicsHeading: string;
    topics: TopicCard[];
}
