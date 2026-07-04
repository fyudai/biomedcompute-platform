"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface MathSidebarProps {
    href: string;
    title: string;
    units: {
        id: string;
        title: string;
        href: string;
    }[];
}

export default function MathSidebar({
    href,
    title,
    units,
}: MathSidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="sticky top-24 h-fit">
            {/* Title */}
            <Link href={href}>
                <h3 className="font-serif text-2xl font-medium border-b pb-4 transition hover:text-sky-700">
                    {title}
                </h3>
            </Link>

            {/* Units */}
            <nav className="mt-6 space-y-4">
                {units.map((unit, index) => {
                    const isActive = pathname === unit.href;
                    return (
                        <Link
                            key={unit.id}
                            href={unit.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`block text-sm transition hover:text-sky-700 ${
                                isActive
                                    ? "font-medium text-sky-700"
                                    : "text-slate-600"
                            }`}
                        >
                            <p>Unit {index + 1}</p>
                            <p>{unit.title}</p>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
