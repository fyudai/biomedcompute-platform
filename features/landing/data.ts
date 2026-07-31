import { CTA_LABELS, CTA_ROUTES } from "@/features/navigation/route";
import { mathClassData } from "@/features/math-content/data";
import { codingLabsData } from "@/features/coding-content/data";
import { availableLabs } from "@/features/coding-content/registry";
import { authoredSections, LAB_SECTIONS } from "@/features/coding-content/sections";
import { researchApplicationTopics } from "@/features/content/data/applicationData";
import { journalClubTopics } from "@/features/content/data/journalData";

// Primary navigation (navbar) — the four frameworks plus About.
export const navLinks = [
    { label: "Math Class", href: CTA_ROUTES.mathClass },
    { label: "Coding Labs", href: CTA_ROUTES.codingLabs },
    { label: "Research", href: CTA_ROUTES.researchApplications },
    { label: "Journal Club", href: CTA_ROUTES.journalClub },
    { label: "About", href: "/about" },
];

export interface FooterLink {
    label: string;
    href: string;
    /** Opens in a new tab. */
    external?: boolean;
}

export interface FooterSection {
    title: string;
    /** The page the column indexes; its heading links there. */
    href?: string;
    links: FooterLink[];
}

// Footer navigation — grouped into columns.
//
// The two built frameworks index their own second level, straight from the
// registries: the footer is the one place on every page that can show the
// shape of the curriculum, and listing four pillar names told a reader
// nothing they could not already see in the navbar. Deriving it also means a
// new domain or category appears here the day it is added.
//
// There is no "Connect" column: it held a GitHub link pointing at a personal
// profile rather than this repo, and a `mailto:` on a domain that is not
// configured. Both were marked as placeholders to replace, and a dead link in
// the footer of every page is worse than no column. `external` stays on the
// type because that column is coming back once its destinations are real.
export const footerSections: FooterSection[] = [
    {
        title: CTA_LABELS.mathClass,
        href: CTA_ROUTES.mathClass,
        links: mathClassData.map((category) => ({
            label: category.title,
            href: category.href,
        })),
    },
    {
        title: CTA_LABELS.codingLabs,
        href: CTA_ROUTES.codingLabs,
        links: codingLabsData.map((domain) => ({
            label: domain.title,
            href: domain.href,
        })),
    },
    {
        title: "Platform",
        links: [
            {
                label: "Research Applications",
                href: CTA_ROUTES.researchApplications,
            },
            { label: "Journal Club", href: CTA_ROUTES.journalClub },
            { label: "About", href: "/about" },
            { label: "The approach", href: "/about#approach" },
            { label: "Our Vision", href: "/#vision" },
        ],
    },
]

// CTA Buttons — the four pillars, presented as a guided path (Learn → Discuss).
export const CTAButtons = [
    {
        id: "cta-math",
        kicker: "Learn",
        title: "Math Foundation Class",
        description: "Learn the mathematical knowledge for modern scientific computing.",
        href: CTA_ROUTES.mathClass
    },
    {
        id: "cta-code",
        kicker: "Implement",
        title: "Computational Methods & Implementation Lab",
        description: "Transform mathematical theory into practical computational tools.",
        href: CTA_ROUTES.codingLabs
    },
    {
        id: "cta-research",
        kicker: "Apply",
        title: "Research Applications & Case Studies",
        description: "Connect computational knowledge to real-world biomedical research.",
        href: CTA_ROUTES.researchApplications
    },
    {
        id: "cta-journal",
        kicker: "Discuss",
        title: "Frontier Research Journal Club",
        description: "A collaborative community for cutting-edge scientific developments.",
        href: CTA_ROUTES.journalClub
    }
]

// Learning Philosophy data
export const philosophy = [
    {
        title: "LEARN",
        description:
            "Build mathematical intuition and theoretical understanding.",
    },

    {
        title: "IMPLEMENT",
        description:
            "Develop computational methods from first principles through coding.",
    },

    {
        title: "DISCOVER",
        description:
            "Apply computational methods to modern biomedical research and emerging scientific problems.",
    },
];

/* ---------------------------------------------------------------------------
   Core framework data.

   The two built pillars read their items straight out of the content
   registries. They used to be hand-written strings, and they had already
   drifted: the list advertised "Image Computing" and "Statistical Modeling",
   neither of which is a domain, while Information Theory — the one domain with
   a lab you can actually open — was missing entirely. Deriving them means the
   landing page describes the curriculum that exists, and keeps describing it
   as labs are authored.

   Research Applications and Journal Club derive from their topic cards for the
   same reason. Those pillars are still scoped rather than built, so their
   items carry `status: "planned"` and render without links — the same rule the
   pillar pages and the lab registry use.
   --------------------------------------------------------------------------- */

export interface FrameworkItem {
    label: string;
    href: string;
    /** Scale of what is behind the link — "7 units", "4 labs · 1 live". */
    meta?: string;
    status: "available" | "planned";
}

export interface Framework {
    id: string;
    titles: string[];
    description: string;
    /** The pillar this section is about. */
    href: string;
    reverse: boolean;
    items: FrameworkItem[];
}

const mathItems: FrameworkItem[] = mathClassData.map((category) => ({
    label: category.title,
    href: category.href,
    meta: `${category.units.length} units`,
    status: "available",
}));

const codingItems: FrameworkItem[] = codingLabsData.map((domain) => {
    const live = availableLabs(domain).length;
    return {
        label: domain.title,
        href: domain.href,
        meta: live
            ? `${domain.labs.length} labs · ${live} live`
            : `${domain.labs.length} labs`,
        status: "available",
    };
});

const topicItems = (topics: { title: string; href: string; status: string }[]) =>
    topics.map((topic) => ({
        label: topic.title,
        href: topic.href,
        status: topic.status as "available" | "planned",
    }));

export const frameworks: Framework[] = [
    {
        id: "math",
        titles: ["Mathematical", "Foundation Class"],
        description:
            "Build the mathematical intuition necessary for modern computational biomedical science. Three categories, mapped unit by unit, each one feeding the algorithms in the lab.",
        href: CTA_ROUTES.mathClass,
        reverse: false,
        items: mathItems,
    },

    {
        id: "implementation",
        titles: ["Computational Methods", "and", "Implementation Lab"],
        description:
            "Transform mathematical concepts into executable algorithms through hands-on coding. Every lab derives the method, implements it in plain Python, and runs it in your browser.",
        href: CTA_ROUTES.codingLabs,
        reverse: true,
        items: codingItems,
    },

    {
        id: "research",
        titles: ["Research Applications", "and", "Case Studies"],
        description:
            "Apply computational methods to real biomedical research problems and reproduce published scientific work.",
        href: CTA_ROUTES.researchApplications,
        reverse: false,
        items: topicItems(researchApplicationTopics),
    },

    {
        id: "journal",
        titles: ["Frontier Research", "Journal Club"],
        description:
            "A living community for exploring newly emerging computational methods shaping biomedical science.",
        href: CTA_ROUTES.journalClub,
        reverse: true,
        items: topicItems(journalClubTopics),
    },
];

/* ---------------------------------------------------------------------------
   What is actually built, for the "Live now" section.

   Derived rather than written down, so it stays true without anyone
   remembering to update it: a lab becomes routable by flipping its `status` to
   "available", and that same flip is what puts it on the landing page.
   --------------------------------------------------------------------------- */

export interface LiveLab {
    id: string;
    domain: string;
    title: string;
    href: string;
    summary: string;
    tags: string[];
    /** Authored sections out of the 13 the contract defines. */
    sections: number;
    totalSections: number;
    /** Listings a learner can execute in place. */
    runnable: number;
}

export const liveLabs: LiveLab[] = codingLabsData.flatMap((domain) =>
    availableLabs(domain).map((lab) => ({
        id: lab.id,
        domain: domain.title,
        title: lab.title,
        href: lab.href,
        summary: lab.summary,
        tags: [lab.level, lab.language].filter((tag): tag is string =>
            Boolean(tag),
        ),
        sections: authoredSections(lab).size,
        totalSections: LAB_SECTIONS.length,
        runnable: (lab.implementation?.samples ?? []).filter(
            (sample) => sample.runnable,
        ).length,
    })),
);

/** Headline scale of the curriculum, for the "Live now" footnote. */
export const curriculum = {
    mathCategories: mathClassData.length,
    mathUnits: mathClassData.reduce(
        (total, category) => total + category.units.length,
        0,
    ),
    codingDomains: codingLabsData.length,
    codingLabs: codingLabsData.reduce(
        (total, domain) => total + domain.labs.length,
        0,
    ),
};
