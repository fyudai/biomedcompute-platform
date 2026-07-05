import MathCurriculumCard from "@/components/math/MathCurriculumCard"
import { mathClassData } from "@/features/math-content/data"

export default function MathCurriculumSection() {
    return (
        <div className="mt-20">
            <h2 className="font-display text-2xl font-medium text-ink">
                Core themes
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
                {mathClassData.map((category) => (
                    <MathCurriculumCard
                        key={category.id}
                        category={category}
                    />
                ))}
            </div>
        </div>
    )
}