export interface MathLecture {
    id: string;
    title: string;
}

export interface MathChapter {
    id: string;
    title: string;
    lectures: MathLecture[];
}

export interface MathUnit {
    id: string;
    unit: number;
    title: string;
    href: string;
    objective: string;
    chapters: MathChapter[];
}

export interface MathCategory {
    id: string;
    title: string;
    description: string;
    objective: string;
    href: string;
    units: MathUnit[];
}
