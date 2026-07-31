"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const THEMES = [
    { id: "clinical", label: "Clinical Precision", dot: "#0e7490" },
    { id: "spectral", label: "Spectral", dot: "#7c3aed" },
    { id: "histology", label: "Histology", dot: "#be185d" },
] as const;

const MODES = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "system", label: "System" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];
type ModeId = (typeof MODES)[number]["id"];

/* -------------------------------------------------------------------------
   The <html> attributes and localStorage are the store — React subscribes to
   them, it does not own them.

   The no-flash script in app/layout.tsx writes both before React exists, so a
   component holding its own useState would have to render a default and then
   correct itself in an effect: a cascading render, and a visible flash of the
   wrong swatch on every page load. Reading through useSyncExternalStore gets
   the applied value on the first client render instead.
   ------------------------------------------------------------------------- */

const listeners = new Set<() => void>();

function subscribe(onStoreChange: () => void) {
    listeners.add(onStoreChange);
    return () => {
        listeners.delete(onStoreChange);
    };
}

function emit() {
    for (const listener of listeners) listener();
}

function isTheme(value: string | null): value is ThemeId {
    return THEMES.some((t) => t.id === value);
}

function isMode(value: string | null): value is ModeId {
    return MODES.some((m) => m.id === value);
}

// Read straight off the DOM: the script has already validated the stored value
// and applied it, so the attribute is the truth.
function getTheme(): ThemeId {
    const attr = document.documentElement.getAttribute("data-theme");
    return isTheme(attr) ? attr : "clinical";
}

// The mode *preference* is not recoverable from the DOM — `data-mode` holds
// the resolved light/dark, and "system" resolves to one of those two. So it is
// read back from storage, which is also what the no-flash script reads.
function getMode(): ModeId {
    let stored: string | null = null;
    try {
        stored = localStorage.getItem("bmc-mode");
    } catch {
        /* storage unavailable — fall through to the default */
    }
    return isMode(stored) ? stored : "system";
}

// Hydration reads what layout.tsx put in the markup; the script's real values
// arrive on the getSnapshot immediately after, which React resolves with a
// re-render rather than a mismatch.
const serverTheme = (): ThemeId => "clinical";
const serverMode = (): ModeId => "system";

function prefersDark() {
    return (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
    );
}

function applyMode(mode: ModeId) {
    const dark = mode === "dark" || (mode === "system" && prefersDark());
    document.documentElement.setAttribute("data-mode", dark ? "dark" : "light");
}

export default function ThemeSwitcher() {
    const theme = useSyncExternalStore(subscribe, getTheme, serverTheme);
    const mode = useSyncExternalStore(subscribe, getMode, serverMode);
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Keep in sync with the OS while in System mode.
    useEffect(() => {
        if (mode !== "system") return;
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const onChange = () => applyMode("system");
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, [mode]);

    // Close on outside click.
    useEffect(() => {
        function onClick(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", onClick);
        return () => document.removeEventListener("mousedown", onClick);
    }, []);

    function chooseTheme(id: ThemeId) {
        document.documentElement.setAttribute("data-theme", id);
        try {
            localStorage.setItem("bmc-theme", id);
        } catch {
            /* ignore storage errors */
        }
        emit();
    }

    function chooseMode(id: ModeId) {
        applyMode(id);
        try {
            localStorage.setItem("bmc-mode", id);
        } catch {
            /* ignore storage errors */
        }
        emit();
    }

    const active = THEMES.find((t) => t.id === theme) ?? THEMES[0];

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={`Appearance: ${active.label}, ${mode} mode`}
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
                    className="absolute right-0 z-50 mt-2 w-56 rounded-xl border bg-card p-1.5 shadow-lg"
                >
                    <p className="px-2 pt-1 pb-1.5 text-xs font-medium text-faint">
                        Color theme
                    </p>
                    {THEMES.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            role="menuitemradio"
                            aria-checked={t.id === theme}
                            onClick={() => chooseTheme(t.id)}
                            className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition hover:bg-brand-soft ${
                                t.id === theme ? "font-medium text-brand" : "text-body"
                            }`}
                        >
                            <span
                                className="h-3.5 w-3.5 rounded-full"
                                style={{ backgroundColor: t.dot }}
                            />
                            {t.label}
                            {t.id === theme && <span className="ml-auto text-brand">✓</span>}
                        </button>
                    ))}

                    <div className="my-1.5 border-t" />

                    <p className="px-2 pb-1.5 text-xs font-medium text-faint">
                        Appearance
                    </p>
                    <div className="flex gap-1 px-1 pb-0.5">
                        {MODES.map((m) => (
                            <button
                                key={m.id}
                                type="button"
                                role="menuitemradio"
                                aria-checked={m.id === mode}
                                onClick={() => chooseMode(m.id)}
                                className={`flex-1 rounded-lg border px-2 py-1.5 text-xs transition hover:bg-brand-soft ${
                                    m.id === mode
                                        ? "border-brand font-medium text-brand"
                                        : "text-muted"
                                }`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
