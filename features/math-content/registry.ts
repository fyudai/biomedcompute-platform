import { mathClassData } from "./data";
import type { MathCategory, MathUnit } from "./types";

// Single source of truth for resolving math-class routes from the content
// registry. Dynamic routes ([category] and [category]/[unit]) and every
// generated <Link href> read from here, so URLs and data can never drift.

export function getCategory(categoryId: string): MathCategory | undefined {
    return mathClassData.find((category) => category.id === categoryId);
}

export function getUnit(
    categoryId: string,
    unitId: string,
): { category: MathCategory; unit: MathUnit } | undefined {
    const category = getCategory(categoryId);
    const unit = category?.units.find((u) => u.id === unitId);
    return category && unit ? { category, unit } : undefined;
}

// Params for generateStaticParams — prerender every category and unit page.
export function categoryParams(): { category: string }[] {
    return mathClassData.map((category) => ({ category: category.id }));
}

export function unitParams(): { category: string; unit: string }[] {
    return mathClassData.flatMap((category) =>
        category.units.map((unit) => ({ category: category.id, unit: unit.id })),
    );
}
