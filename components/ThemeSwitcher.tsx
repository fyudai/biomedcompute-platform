"use client";

import { useEffect, useRef, useState } from "react";

const THEMES = [
    { id: "clinical", label: "Clinical Precision", dot: "#0e7490" },
    { id: "spectral", label: "Spectral", dot: "#7c3aed" },
    { id: "histology", label: "Histology", dot: "#be185d" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

export default function ThemeSwitcher() {
    const [current, setCurrent] = useState<ThemeId>("clinical");
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Reflect the theme the no-flash script already applied to <html>.
    useEffect(() => {
        const attr = document.documentElement.getAttribute("data-theme");
        if (attr && THEMES.some((t) => t.id === attr)) {
            setCurrent(attr as ThemeId);
        }
    }, []);

    // Close the menu on outside click.
    useEffect(() => {
        function onClick(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", onClick);
        return () => document.removeEventListener("mousedown", onClick);
    }, []);

    function choose(id: ThemeId) {
        document.documentElement.setAttribute("data-theme", id);
        try {
            localStorage.setItem("bmc-theme", id);
        } catch {
            /* ignore storage errors (private mode, etc.) */
        }
        setCurrent(id);
        setOpen(false);
    }

    const active = THEMES.find((t) => t.id === current) ?? THEMES[0];

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={`Theme: ${active.label}`}
                className="flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition hover:border-brand"
            >
                <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: active.dot }}
                />
                <span className="hidden text-body sm:inline">Theme</span>
            </button>

            {open && (
                <div
                    role="menu"
                    className="absolute right-0 z-50 mt-2 w-56 rounded-xl border bg-card p-1 shadow-lg"
                >
                    {THEMES.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            role="menuitemradio"
                            aria-checked={t.id === current}
                            onClick={() => choose(t.id)}
                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-brand-soft ${
                                t.id === current ? "font-medium text-brand" : "text-body"
                            }`}
                        >
                            <span
                                className="h-3.5 w-3.5 rounded-full"
                                style={{ backgroundColor: t.dot }}
                            />
                            {t.label}
                            {t.id === current && (
                                <span className="ml-auto text-brand">✓</span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
