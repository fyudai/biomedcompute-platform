"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import SidebarPanel from "@/components/ui/SidebarPanel";

interface Section {
    id: string;
    label: string;
    authored: boolean;
}

interface Props {
    /** One level up — the domain for a lab, the unit for a lecture. */
    parent: { title: string; href: string };
    /** The page you are on. */
    title: string;
    sections: Section[];
}

// A long content page navigates *within* itself: its sections, with a
// scroll-spy marking where you are. Navigation between sibling pages lives one
// level up, which is what the `parent` link goes back to.
export default function SectionNav({ parent, title, sections }: Props) {
    const [active, setActive] = useState(sections[0]?.id ?? "");

    // Depend on the id list rather than the array identity — the props come
    // from a server component and are rebuilt on every render.
    const ids = sections.map((section) => section.id).join(",");

    useEffect(() => {
        const sectionIds = ids.split(",");
        let frame = 0;

        // The active section is the last one whose top has scrolled above the
        // header line. Simpler than an observer, and correct when several
        // short sections share the viewport.
        const update = () => {
            frame = 0;
            let current = sectionIds[0];
            for (const id of sectionIds) {
                const element = document.getElementById(id);
                if (element && element.getBoundingClientRect().top <= 140) {
                    current = id;
                }
            }
            setActive(current);
        };

        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [ids]);

    const activeLabel = sections.find((section) => section.id === active)?.label;

    return (
        <SidebarPanel label="On this page" current={activeLabel ?? title}>
            {/* Back up a level */}
            <Link href={parent.href} className="group/back border-b pb-4">
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-faint transition-colors group-hover/back:text-brand">
                    ← {parent.title}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium leading-tight text-ink transition-colors group-hover/back:text-brand">
                    {title}
                </h3>
            </Link>

            <nav className="mt-6 space-y-1 lg:min-h-0 lg:overflow-y-auto">
                {sections.map((section, index) => {
                    const isActive = section.id === active;
                    return (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            aria-current={isActive ? "location" : undefined}
                            className={`flex items-baseline gap-3 border-l-2 py-1.5 pl-3 text-sm transition-colors ${
                                isActive
                                    ? "border-brand font-medium text-brand"
                                    : "border-transparent text-muted hover:text-brand"
                            } ${section.authored ? "" : "opacity-50"}`}
                        >
                            <span className="w-5 shrink-0 tabular-nums text-xs text-faint">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1 leading-snug">{section.label}</span>
                        </a>
                    );
                })}
            </nav>
        </SidebarPanel>
    );
}
