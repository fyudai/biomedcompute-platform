"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import SidebarPanel from "@/components/ui/SidebarPanel";
import { mathClassData } from "@/features/math-content/data";

/**
 * Full-curriculum navigator: every module and every unit is always visible, so
 * any unit in any module is one click away from anywhere in the math class.
 * Below `lg` it collapses into a single button — see `SidebarPanel`.
 *
 * Lectures are the exception to "always visible", and have to be. There are
 * 218 of them against 17 units, so listing them the same way would turn a
 * 17-link sidebar into a 235-link one and bury the curriculum it exists to
 * show. They appear under the active unit only — which is where a reader is
 * working, and the one place the extra depth is worth its length.
 */
export default function MathSidebar() {
    const pathname = usePathname();
    const activeCategory = mathClassData.find((category) =>
        pathname.startsWith(category.href),
    );
    // On a lecture page the pathname is one level deeper than the unit, so
    // this matches the unit's subtree rather than the unit exactly.
    const activeUnit = activeCategory?.units.find(
        (unit) => pathname === unit.href || pathname.startsWith(`${unit.href}/`),
    );

    return (
        <SidebarPanel
            label="Mathematical Foundation Class"
            current={activeUnit?.title ?? activeCategory?.title ?? "Curriculum"}
        >
            {/* Back to the whole class */}
            <Link href="/math-class" className="hidden lg:block">
                <h3 className="font-display text-2xl font-medium border-b pb-4 transition hover:text-brand">
                    Mathematical Foundation Class
                </h3>
            </Link>

            <nav className="space-y-6 lg:mt-6 lg:min-h-0 lg:overflow-y-auto">
                {mathClassData.map((category) => {
                    const isActiveCategory = category.id === activeCategory?.id;

                    return (
                        <div key={category.id}>
                            {/* Module header */}
                            <Link
                                href={category.href}
                                className={`text-sm font-semibold transition hover:text-brand ${
                                    isActiveCategory ? "text-brand" : "text-ink"
                                }`}
                            >
                                {category.title}
                            </Link>

                            {/* Units — dimmed for non-active modules */}
                            <div className="mt-3 space-y-3 border-l pl-4">
                                {category.units.map((unit, index) => {
                                    const isActiveUnit = pathname === unit.href;
                                    const expanded = unit.id === activeUnit?.id;
                                    const lectures = expanded
                                        ? unit.chapters.flatMap(
                                              (chapter) => chapter.lectures,
                                          )
                                        : [];

                                    return (
                                        <div key={unit.id}>
                                            <Link
                                                href={unit.href}
                                                aria-current={isActiveUnit ? "page" : undefined}
                                                className={`block text-sm transition hover:text-brand ${
                                                    isActiveCategory
                                                        ? ""
                                                        : "opacity-60 hover:opacity-100"
                                                } ${
                                                    isActiveUnit
                                                        ? "font-medium text-brand"
                                                        : "text-muted"
                                                }`}
                                            >
                                                <span className="text-xs text-faint">
                                                    Unit {index + 1}
                                                </span>
                                                <span className="block">{unit.title}</span>
                                            </Link>

                                            {/* Only the active unit's lectures,
                                                and only the ones that resolve —
                                                a planned lecture in the sidebar
                                                would be a link to nothing. */}
                                            {lectures.length > 0 && (
                                                <div className="mt-2 space-y-1.5 border-l pl-3">
                                                    {lectures.map((lecture) =>
                                                        lecture.status === "available" ? (
                                                            <Link
                                                                key={lecture.id}
                                                                href={lecture.href}
                                                                aria-current={
                                                                    pathname === lecture.href
                                                                        ? "page"
                                                                        : undefined
                                                                }
                                                                className={`block text-xs leading-snug transition hover:text-brand ${
                                                                    pathname === lecture.href
                                                                        ? "font-medium text-brand"
                                                                        : "text-muted"
                                                                }`}
                                                            >
                                                                {lecture.title}
                                                            </Link>
                                                        ) : (
                                                            <p
                                                                key={lecture.id}
                                                                className="text-xs leading-snug text-faint"
                                                            >
                                                                {lecture.title}
                                                            </p>
                                                        ),
                                                    )}
                                                </div>
                                            )}
                                        </div>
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
