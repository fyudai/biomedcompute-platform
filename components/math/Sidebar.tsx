"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mathClassData } from "@/features/math-content/data";

// Full-curriculum navigator: every module and every unit is always visible, so
// any unit in any module is one click away from anywhere in the math class.
export default function MathSidebar() {
    const pathname = usePathname();
    const activeCategory = mathClassData.find((category) =>
        pathname.startsWith(category.href),
    );

    return (
        <aside className="sticky top-24 flex max-h-[calc(100vh-8rem)] flex-col">
            {/* Back to the whole class */}
            <Link href="/math-class">
                <h3 className="font-serif text-2xl font-medium border-b pb-4 transition hover:text-sky-700">
                    Mathematical Foundation Class
                </h3>
            </Link>

            <nav className="mt-6 space-y-6 overflow-y-auto">
                {mathClassData.map((category) => {
                    const isActiveCategory = category.id === activeCategory?.id;

                    return (
                        <div key={category.id}>
                            {/* Module header */}
                            <Link
                                href={category.href}
                                className={`text-sm font-semibold transition hover:text-sky-700 ${
                                    isActiveCategory ? "text-sky-700" : "text-slate-900"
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
                                            className={`block text-sm transition hover:text-sky-700 ${
                                                isActiveCategory
                                                    ? ""
                                                    : "opacity-60 hover:opacity-100"
                                            } ${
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
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
}
