import type { MonthRaces, MRDataRaces, Races } from "../../../api/types"
import { useFetch } from "../../../hooks/useFetch"
import { timeToRaceFormatter } from "../../utils/dateTime"

import MonthSection from "./MonthSection"

type MCCProps = {
    racesByMonth: MonthRaces[]
    nextRace: Races
    now: number
}

export default function MainCalendarContent({ racesByMonth, nextRace, now }: MCCProps) {

    const { data } = useFetch<MRDataRaces>("https://api.jolpi.ca/ergast/f1/current/results/1/")

    const raceResults = data?.MRData.RaceTable.Races ?? [];
    const nextRaceCountdown = timeToRaceFormatter(nextRace, now);

    const nextRoundInt = parseInt(nextRace.round) || Infinity;

    const monthSectionProps = { raceResults, nextRaceCountdown, nextRoundInt }

    return (
        <div className="max-w-7xl mx-auto pt-4 pb-16 px-8">
            {
                racesByMonth.map(raceMonth => {
                    return (
                        <MonthSection key={raceMonth.month} { ...monthSectionProps } raceMonth={raceMonth} />
                    )     
                })
            }
        </div>
    )
}