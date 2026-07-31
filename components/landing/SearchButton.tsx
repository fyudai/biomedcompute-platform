/**
 * The search affordance in the navbar. It does not search anything yet.
 *
 * Rendered the way the rest of the platform renders unbuilt scope: visible,
 * muted, and not interactive — the same rule that keeps planned labs listed on
 * their domain page without a link. So it is a `disabled` button carrying a
 * "Soon" chip rather than a live-looking field, and it is out of the tab order
 * because a keyboard user should not land on a control that does nothing.
 *
 * The chip is where the `⌘K` hint goes once the palette exists; showing that
 * hint now would promise a shortcut that is not listening.
 *
 * Two things constrain the layout, both measured rather than guessed:
 *
 *   - **Height.** The bar is 71px (79px at `lg`), and `--nav-offset` in
 *     globals.css is the number every anchor jump uses to clear it. `py-2` on
 *     a `text-sm` line box gives 38px, exactly matching the theme control, so
 *     the bar does not grow.
 *   - **Width.** At `lg` the row already needs ~791px of the 960 available;
 *     a full-width field does not fit. So the label and chip appear only at
 *     `xl`, and between `lg` and `xl` this collapses to the icon alone. Below
 *     `lg` it is hidden entirely — the row there is a logo, the theme control,
 *     and the menu button, with about 20px to spare.
 */
export default function SearchButton() {
    return (
        <button
            type="button"
            disabled
            aria-label="Search the curriculum — not available yet"
            className="hidden cursor-not-allowed items-center gap-2 rounded-full border px-3 py-2 text-sm text-faint lg:flex"
        >
            <svg
                aria-hidden
                viewBox="0 0 20 20"
                className="h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
            >
                <circle cx="9" cy="9" r="5.5" />
                <path d="M13 13l4 4" />
            </svg>
            <span className="hidden xl:inline">Search</span>
            <span className="hidden rounded-full border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] xl:inline">
                Soon
            </span>
        </button>
    );
}
