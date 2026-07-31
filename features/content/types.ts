export interface TopicCard {
    id: string;
    title: string;
    description: string;
    href: string;
    /**
     * Whether `href` resolves to a page that exists yet. Only "available"
     * topics render as links, so a pillar can advertise its planned scope
     * without shipping dead links. Defaults to planned.
     */
    status?: "available" | "planned";
}