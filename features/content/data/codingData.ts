import { codingLabsData } from "@/features/coding-content/data";
import type { TopicCard } from "../types";

// Derived from the coding-content registry so the pillar page, the domain
// pages, and the lab pages can never describe different curricula.
export const codingLabTopics: TopicCard[] = codingLabsData.map((domain) => ({
    id: domain.id,
    title: domain.title,
    description: domain.description,
    href: domain.href,
    status: "available",
}));
