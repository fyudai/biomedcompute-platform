"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActivePath } from "@/features/navigation/route";
import type { NavigationLink } from "@/types/common";

/**
 * The desktop link row.
 *
 * A client island purely to read the pathname: the row had no current-page
 * state at all, so a reader three levels into the Coding Labs saw nothing in
 * the navbar telling them which framework they were in — while the mobile
 * menu, both sidebars, and the in-lab section nav all marked it. The matching
 * rule lives in `isActivePath` so this and `MobileMenu` cannot disagree.
 */
export default function PrimaryNav({ links }: { links: NavigationLink[] }) {
    const pathname = usePathname();

    return (
        <ul className="hidden items-center gap-8 lg:flex">
            {links.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                    <li key={link.label} className="whitespace-nowrap">
                        <Link
                            href={link.href}
                            aria-current={active ? "page" : undefined}
                            className={`text-sm transition ${
                                active
                                    ? "font-medium text-brand"
                                    : "text-body hover:text-brand"
                            }`}
                        >
                            {link.label}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
