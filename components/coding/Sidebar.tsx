"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import SidebarPanel from "@/components/ui/SidebarPanel";
import { codingLabsData } from "@/features/coding-content/data";

// Full-curriculum navigator: every domain and every lab is always visible, so
// any lab in any domain is one click away. Planned labs are listed but not
// linked — the curriculum is visible before it is built. Below `lg` it
// collapses into a single button — see `SidebarPanel`.
export default function CodingSidebar() {
    const pathname = usePathname();
    const activeDomain = codingLabsData.find((domain) =>
        pathname.startsWith(domain.href),
    );
    const activeLab = activeDomain?.labs.find((lab) => pathname === lab.href);

    return (
        <SidebarPanel
            label="Computational Coding Lab"
            current={activeLab?.title ?? activeDomain?.title ?? "Curriculum"}
        >
            {/* Back to the whole pillar */}
            <Link href="/coding-labs" className="hidden lg:block">
                <h3 className="font-display text-2xl font-medium border-b pb-4 transition hover:text-brand">
                    Computational Coding Lab
                </h3>
            </Link>

            <nav className="space-y-6 lg:mt-6 lg:min-h-0 lg:overflow-y-auto">
                {codingLabsData.map((domain) => {
                    const isActiveDomain = domain.id === activeDomain?.id;

                    return (
                        <div key={domain.id}>
                            {/* Domain header */}
                            <Link
                                href={domain.href}
                                className={`text-sm font-semibold transition hover:text-brand ${
                                    isActiveDomain ? "text-brand" : "text-ink"
                                }`}
                            >
                                {domain.title}
                            </Link>

                            {/* Labs — dimmed for non-active domains */}
                            <div className="mt-3 space-y-3 border-l pl-4">
                                {domain.labs.map((lab) => {
                                    const isActiveLab = pathname === lab.href;
                                    const dimmed = isActiveDomain
                                        ? ""
                                        : "opacity-60 hover:opacity-100";

                                    if (lab.status !== "available") {
                                        return (
                                            <div
                                                key={lab.id}
                                                className={`block text-sm text-faint ${
                                                    isActiveDomain ? "" : "opacity-60"
                                                }`}
                                            >
                                                <span className="text-xs">
                                                    Lab {lab.lab} · Planned
                                                </span>
                                                <span className="block">{lab.title}</span>
                                            </div>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={lab.id}
                                            href={lab.href}
                                            aria-current={isActiveLab ? "page" : undefined}
                                            className={`block text-sm transition hover:text-brand ${dimmed} ${
                                                isActiveLab
                                                    ? "font-medium text-brand"
                                                    : "text-muted"
                                            }`}
                                        >
                                            <span className="text-xs text-faint">
                                                Lab {lab.lab}
                                            </span>
                                            <span className="block">{lab.title}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </nav>
        </SidebarPanel>
    );
}
