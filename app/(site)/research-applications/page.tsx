import type { Metadata } from "next";

import PillarPage from "@/components/pillars/PillarPage";
import { researchApplicationsPillar } from "@/features/pillars/data";

export const metadata: Metadata = {
    title: "Research Applications — BioMedCompute Lab",
    description: researchApplicationsPillar.description,
};

export default function ResearchApplications() {
    return <PillarPage pillar={researchApplicationsPillar} />;
}
