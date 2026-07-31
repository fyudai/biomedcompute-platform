"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import Container from "@/components/ui/Container";
import type { NavigationLink } from "@/types/common";

/**
 * The primary navigation below `lg`, where the link row is hidden.
 *
 * It is a client island inside the otherwise-static navbar. The panel is
 * `absolute` against the fixed <header>, so it hangs under the bar at full
 * width rather than pushing the page down.
 */
export default function MobileMenu({ links }: { links: NavigationLink[] }) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const panelId = useId();
    const ref = useRef<HTMLDivElement>(null);

    // Arriving somewhere new closes the menu. Adjusted during render rather
    // than in an effect, so the panel never flashes open on the new page.
    const [renderedFor, setRenderedFor] = useState(pathname);
    if (renderedFor !== pathname) {
        setRenderedFor(pathname);
        setOpen(false);
    }

    useEffect(() => {
        if (!open) return;

        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") setOpen(false);
        }
        function onPointerDown(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("mousedown", onPointerDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("mousedown", onPointerDown);
        };
    }, [open]);

    return (
        <div className="lg:hidden" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex items-center rounded-full border p-2 text-ink transition hover:border-brand"
            >
                <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                >
                    {open ? (
                        <>
                            <path d="M5 5l10 10" />
                            <path d="M15 5L5 15" />
                        </>
                    ) : (
                        <>
                            <path d="M3 6h14" />
                            <path d="M3 10h14" />
                            <path d="M3 14h14" />
                        </>
                    )}
                </svg>
            </button>

            {open && (
                <div
                    id={panelId}
                    className="absolute inset-x-0 top-full border-b bg-card shadow-lg"
                >
                    <Container>
                        <ul className="flex flex-col py-2">
                            {links.map((link) => {
                                const active =
                                    link.href === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(link.href);
                                return (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            aria-current={active ? "page" : undefined}
                                            className={`block border-b py-3 text-base transition last:border-b-0 hover:text-brand ${
                                                active
                                                    ? "font-medium text-brand"
                                                    : "text-body"
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </Container>
                </div>
            )}
        </div>
    );
}
