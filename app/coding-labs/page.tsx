import type { Metadata } from "next";

import PillarPage from "@/components/pillars/PillarPage";
import { codingLabsPillar } from "@/features/pillars/data";

export const metadata: Metadata = {
    title: "Coding Labs — BioMedCompute Lab",
    description: codingLabsPillar.description,
};

export default function CodingLabs() {
    return <PillarPage pillar={codingLabsPillar} />;
}
