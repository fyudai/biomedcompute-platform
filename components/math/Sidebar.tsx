"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import SidebarPanel from "@/components/ui/SidebarPanel";
import { mathClassData } from "@/features/math-content/data";

// Full-curriculum navigator: every module and every unit is always visible, so
// any unit in any module is one click away from anywhere in the math class.
// Below `lg` it collapses into a single button — see `SidebarPanel`.
export default function MathSidebar() {
    const pathname = usePathname();
    const activeCategory = mathClassData.find((category) =>
        pathname.startsWith(category.href),
    );
    const activeUnit = activeCategory?.units.find(
        (unit) => pathname === unit.href,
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
                                    return (
                                        <Link
                                            key={unit.id}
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
