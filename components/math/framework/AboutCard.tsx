import { Eyebrow, panelClass } from "@/components/ui/Card";
import CardEyebrow from "@/components/ui/CardEyebrow";
import NumberedRow from "@/components/ui/NumberedRow";

interface Props {
    objective: string;
    units: {
        title: string;
        id: string;
    }[];
}

export default function AboutCard({
    objective,
    units,
}: Props) {
    return (
        <div className={panelClass}>
            <Eyebrow>About this class</Eyebrow>

            {/* Objective — lead paragraph */}
            <p className="mt-4 text-lg leading-relaxed text-body">
                {objective}
            </p>

            {/* Units */}
            <div className="mt-8">
                <CardEyebrow
                    left={`${String(units.length).padStart(2, "0")} Units`}
                />
                <ul className="mt-2 divide-y divide-hairline">
                    {units.map((unit, index) => (
                        <NumberedRow
                            key={unit.id}
                            index={index}
                            href={`#${unit.id}`}
                            arrow="down"
                        >
                            {unit.title}
                        </NumberedRow>
                    ))}
                </ul>
            </div>
        </div>
    );
}
