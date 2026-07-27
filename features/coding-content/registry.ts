import { codingLabsData } from "./data";
import type { CodingDomain, CodingLab } from "./types";

// Single source of truth for resolving coding-lab routes from the content
// registry. Dynamic routes ([domain] and [domain]/[lab]) and every generated
// <Link href> read from here, so URLs and data can never drift.
//
// Only labs marked "available" are routable: a planned lab is listed on its
// domain page without a link rather than resolving to an empty page.

export function getDomain(domainId: string): CodingDomain | undefined {
    return codingLabsData.find((domain) => domain.id === domainId);
}

export function getLab(
    domainId: string,
    labId: string,
): { domain: CodingDomain; lab: CodingLab } | undefined {
    const domain = getDomain(domainId);
    const lab = domain?.labs.find(
        (candidate) => candidate.id === labId && candidate.status === "available",
    );
    return domain && lab ? { domain, lab } : undefined;
}

export function availableLabs(domain: CodingDomain): CodingLab[] {
    return domain.labs.filter((lab) => lab.status === "available");
}

// Params for generateStaticParams — prerender every domain, and every lab
// that actually has content.
export function domainParams(): { domain: string }[] {
    return codingLabsData.map((domain) => ({ domain: domain.id }));
}

export function labParams(): { domain: string; lab: string }[] {
    return codingLabsData.flatMap((domain) =>
        availableLabs(domain).map((lab) => ({ domain: domain.id, lab: lab.id })),
    );
}
