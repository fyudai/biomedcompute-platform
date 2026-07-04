export interface MathLecture {
    id: string;
    title: string;
}

export interface MathChapter {
    id: string;
    title: string;
    lectures: MathLecture[];
}

export interface MathResource {
    label: string;
    href: string;
}

export interface MathResources {
    reading?: MathResource[];
    notes?: MathResource[];
}

export interface MathUnit {
    id: string;
    unit: number;
    title: string;
    href: string;
    objective: string;
    chapters: MathChapter[];
    resources?: MathResources;
}

export interface MathCategory {
    id: string;
    title: string;
    description: string;
    objective: string;
    href: string;
    units: MathUnit[];
}
