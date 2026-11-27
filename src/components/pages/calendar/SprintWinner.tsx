import type { MRDataRaces, Races } from "../../../api/types"
import { useFetch } from "../../../hooks/useFetch"
import { teamColour } from "../../styling/teamColours"
import { toDate, toDateFormatter } from "../../utils/dateTime"
import ResultFact from "./ResultFact"

type SWProps = {
    round: string
    race: Races
}

export default function SprintWinner({ round, race }: SWProps) {

    const { data, loading, error } = useFetch<MRDataRaces>(`https://api.jolpi.ca/ergast/f1/current/${round}/sprint/1`)

    const results = data?.MRData.RaceTable.Races[0].SprintResults ?? []
    const sprintWinner = results[0]

    if (!sprintWinner || !race.Sprint) return <p>No sprint result...</p>

    const rFProps = {
        label: "Sprint Winner",
        colour: teamColour[sprintWinner.Constructor.constructorId ?? "#a3a3a3"],
        code: sprintWinner.Driver.code,
        surname: sprintWinner.Driver.familyName,
        time: sprintWinner.Time.time,
        note: `${sprintWinner.laps} laps, ${toDateFormatter(toDate(race.Sprint), { weekday: "short", day: "numeric", month: "short" })}`
    }


    if (loading) return <p>Loading Sprint Winner...</p>
    if (error) return <p>Unable to fetch Sprint Winner...</p>

    return (
        <ResultFact {...rFProps}/>
    )
}