export interface TopicCard {
    id: string;
    title: string;
    description: string;
    href: string;
    /**
     * Whether `href` resolves to a page that exists yet. Only "available"
     * topics render as links, so a pillar can advertise its planned scope
     * without shipping dead links.
     *
     * Required rather than defaulting to planned, for the same reason
     * `CodingLab.status` is: it is what tells a reader — and
     * `tests/content.test.ts` — that an unresolvable `href` is deliberate
     * scope rather than a broken link.
     */
    status: "available" | "planned";
}