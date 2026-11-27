import type { MRDataRaces, Races } from "../../../api/types";
import { useFetch } from "../../../hooks/useFetch";
import { teamColour } from "../../styling/teamColours";
import { toDate, toDateFormatter } from "../../utils/dateTime";
import ResultFact from "./ResultFact";

type PProps = {
    round: string
    race: Races
}

export default function Pole({ round, race }: PProps) {

    const { data, loading, error } = useFetch<MRDataRaces>(`https://api.jolpi.ca/ergast/f1/current/${round}/qualifying/1`);
     
    const response = data?.MRData.RaceTable.Races[0]?.QualifyingResults ?? [];
    const pole = response[0];

    if (loading) return <p>Fetching qualifying results...</p>
    if (error) return <p>Unable to fetch qualifying results...</p>
    if (!pole) return <p>No pole result...</p>

    const label = "Pole"
    const colour = teamColour[pole.Constructor.constructorId] ?? "#a3a3a3"
    const code = pole.Driver.code
    const surname = pole.Driver.familyName
    const time = pole.Q3 || pole.Q2 || pole.Q1
    const note = `Qualifying, ${toDateFormatter(toDate(race.Qualifying), { weekday: "short", day: "numeric", month: "short" })}`

    const RFProps = { label, colour, code, surname, time, note };

    

    return (
        <ResultFact {...RFProps}/>
    )
}