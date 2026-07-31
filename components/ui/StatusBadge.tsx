import { DEVELOPMENT_STATUS } from "@/lib/site";

/**
 * The "In active development" pill, as it appears on the light surfaces: the
 * landing hero, the math class hero, and every pillar page.
 *
 * The footer carries the same sentence on the dark footer palette, so it keeps
 * its own markup and imports only the string.
 */
export default function StatusBadge() {
    return (
        <span className="inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-brand">
            {DEVELOPMENT_STATUS}
        </span>
    );
}
