import Container from "@/components/ui/Container";

interface FrameworkSectionProps {
    titles: string[],
    description: string;
    items: string[];
    reverse?: boolean;
}

export default function FrameworkSection({
    titles,
    description,
    items,
    reverse = false,
}: FrameworkSectionProps) {
    const output = Array.from(titles, (value, index) => {
        return { index, value };
    });

    return (
        <section className="py-16 lg:py-24">
            <Container>
                <div
                    className={`grid gap-8 md:gap-12 ${reverse ? "md:grid-cols-[60%_40%]" : "md:grid-cols-[40%_60%]"} ${reverse ? "md:grid-flow-col-dense" : ""}`}
                >
                    {/* TEXT BLOCK */}
                    <div className={`md:sticky md:top-24 md:h-fit ${reverse ? "md:col-start-2" : ""}`}>
                        <h2 className="font-display text-3xl/11 font-medium tracking-tight sm:text-4xl/13">
                            {/*title*/}
                            {output.map((out) => (
                                <p key={`${out.index}-${out.value}`}>
                                    {out.value}
                                </p>
                            ))}
                        </h2>
                        <p className="mt-4 text-lg text-muted leading-relaxed">
                            {description}
                        </p>
                    </div>

                    {/* CARDS */}
                    <div className={`grid gap-4 sm:grid-cols-2 ${reverse ? "md:col-start-1" : ""}`}>
                        {items.map((item) => (
                            <div
                                key={item}
                                className="
                                    rounded-2xl
                                    border
                                    p-6
                                    transition
                                    hover:bg-brand-soft
                                    "
                            >
                                <h3 className="font-display font-semibold">
                                    {item}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}