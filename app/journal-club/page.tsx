import type { Metadata } from "next";

import PillarPage from "@/components/pillars/PillarPage";
import { journalClubPillar } from "@/features/pillars/data";

export const metadata: Metadata = {
    title: "Journal Club — BioMedCompute Lab",
    description: journalClubPillar.description,
};

export default function JournalClub() {
    return <PillarPage pillar={journalClubPillar} />;
}
