"use client";

import { useState, type ReactNode } from "react";

/**
 * The hero's figures, as a stack you can deal through.
 *
 * **All of them are in the DOM, all of the time.** They are server-rendered
 * SVG passed in as children, so the stack switches by changing which one is
 * visible rather than by rendering anything new — no client-side figure code,
 * no fetch, and the first card is in the static HTML exactly as it was when
 * the hero held a single figure. With JavaScript off a visitor sees that first
 * card and no controls, which is the same thing they saw before.
 *
 * **One grid cell, four children.** Every card is placed in row 1 / column 1,
 * so the container is as tall as the tallest of them and switching cards never
 * moves the page. Absolute positioning would need a hard-coded height, and the
 * captions are different lengths — the tallest card is not knowable here.
 *
 * **The depth cue is a layered box-shadow on the drawing card, not two
 * decorative divs behind the panel.** That was the first attempt and it looked
 * wrong for a reason worth recording: `Figure` renders `mt-6` above the card
 * and a caption of unknowable length below it, so anything positioned against
 * the *panel* peeks out over the top of the card and draws a box around the
 * caption. The shadow is hung on the card itself — reached with a descendant
 * selector, since `Figure` is shared with the lectures and should not grow a
 * prop for this — so it tracks that element's real bounds whatever the caption
 * does. It is drawn only when there is more than one figure, because a stack
 * of one is a lie about how much there is.
 */

/* Two card edges below the active one: a fill in the surface colour and a
   1px line at the same offset, twice. `-1px` spread keeps each edge narrower
   than the card so they read as sheets underneath rather than a border. */
const STACK_SHADOW =
    "[&_figure>div:first-of-type]:shadow-[0_5px_0_-1px_var(--card),0_5px_0_0_var(--hairline),0_10px_0_-2px_var(--card),0_10px_0_-1px_var(--hairline)]";
export default function FigureStack({
    items,
}: {
    items: { id: string; label: string; source: string; figure: ReactNode }[];
}) {
    const [active, setActive] = useState(0);

    if (items.length === 0) return null;

    const current = items[active] ?? items[0];

    return (
        <div className="min-w-0">
            {items.length > 1 && (
                <div
                    role="tablist"
                    aria-label="Figures from the labs"
                    className="mb-4 flex flex-wrap gap-2"
                >
                    {items.map((item, index) => {
                        const selected = index === active;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                id={`${item.id}-tab`}
                                aria-selected={selected}
                                aria-controls={`${item.id}-panel`}
                                onClick={() => setActive(index)}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                                    selected
                                        ? "bg-brand text-white"
                                        : "border border-hairline text-muted hover:border-brand hover:text-brand"
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Every figure in one cell, so the tallest sets the height and
                nothing below the stack moves when the card changes. */}
            <div className="grid">
                {items.map((item, index) => {
                    const selected = index === active;
                    return (
                        <div
                            key={item.id}
                            role="tabpanel"
                            id={`${item.id}-panel`}
                            aria-labelledby={`${item.id}-tab`}
                            aria-hidden={!selected}
                            inert={!selected}
                            className={`col-start-1 row-start-1 min-w-0 transition-opacity duration-200 ${
                                items.length > 1 ? STACK_SHADOW : ""
                            } ${
                                selected
                                    ? "opacity-100"
                                    : "pointer-events-none opacity-0"
                            }`}
                        >
                            {item.figure}
                        </div>
                    );
                })}
            </div>

            <p className="mt-3 text-xs text-faint">{current.source}</p>
        </div>
    );
}
