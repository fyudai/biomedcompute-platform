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
        <div className="rounded-2xl border bg-card p-8">
            <h3 className="text-xl font-semibold">
                About this class
            </h3>
            <div className="mt-4 space-y-4">
                <div>
                    <p className="font-medium text-muted">
                        {objective}
                    </p>
                </div>

                <div className="">
                    <h3 className="text-xl font-semibold">
                        Units
                    </h3>
                    <div className="mt-4 space-y-2">
                        {units.map((unit, index) => (
                            <a key={unit.id} href={`#${unit.id}`} className="">
                                <p className="text-muted transition hover:text-brand">
                                    {index + 1}. {unit.title}
                                </p>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}