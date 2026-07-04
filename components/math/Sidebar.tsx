"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { mathClassData } from "@/features/math-content/data";

// Full-curriculum navigator: shows all three modules at once so a learner can
// jump to any unit in any module without returning to the math-class landing.
// The active module is always expanded; the other two are collapsible in place.
export default function MathSidebar() {
    const pathname = usePathname();
    const activeCategory = mathClassData.find((category) =>
        pathname.startsWith(category.href),
    );

    const [open, setOpen] = useState<Record<string, boolean>>({});
    const toggle = (id: string) =>
        setOpen((prev) => ({ ...prev, [id]: !prev[id] }));

    return (
        <aside className="sticky top-24 h-fit">
            {/* Back to the whole class */}
            <Link href="/math-class">
                <h3 className="font-serif text-2xl font-medium border-b pb-4 transition hover:text-sky-700">
                    Mathematical Foundation Class
                </h3>
            </Link>

            <nav className="mt-6 space-y-5">
                {mathClassData.map((category) => {
                    const isActiveCategory = category.id === activeCategory?.id;
                    const isExpanded = isActiveCategory || !!open[category.id];

                    return (
                        <div key={category.id}>
                            {/* Module header */}
                            <div className="flex items-center justify-between gap-2">
                                <Link
                                    href={category.href}
                                    className={`text-sm font-semibold transition hover:text-sky-700 ${
                                        isActiveCategory ? "text-sky-700" : "text-slate-900"
                                    }`}
                                >
                                    {category.title}
                                </Link>

                                {isActiveCategory ? (
                                    <span className="rotate-90 select-none text-slate-400">
                                        ›
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => toggle(category.id)}
                                        aria-expanded={isExpanded}
                                        aria-label={`Toggle ${category.title} units`}
                                        className="select-none px-1 text-slate-400 transition hover:text-sky-700"
                                    >
                                        <span
                                            className={`inline-block transition-transform ${
                                                isExpanded ? "rotate-90" : ""
                                            }`}
                                        >
                                            ›
                                        </span>
                                    </button>
                                )}
                            </div>

                            {/* Units */}
                            {isExpanded && (
                                <div className="mt-3 space-y-3 border-l pl-4">
                                    {category.units.map((unit, index) => {
                                        const isActiveUnit = pathname === unit.href;
                                        return (
                                            <Link
                                                key={unit.id}
                                                href={unit.href}
                                                aria-current={isActiveUnit ? "page" : undefined}
                                                className={`block text-sm transition hover:text-sky-700 ${
                                                    isActiveUnit
                                                        ? "font-medium text-sky-700"
                                                        : "text-slate-600"
                                                }`}
                                            >
                                                <span className="text-xs text-slate-400">
                                                    Unit {index + 1}
                                                </span>
                                                <span className="block">{unit.title}</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
}
