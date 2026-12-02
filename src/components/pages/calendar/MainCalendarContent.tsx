import type { MonthRaces, MRDataRaces } from "../../../api/types"
import { useFetch } from "../../../hooks/useFetch"

import MonthSection from "./MonthSection"

type MCCProps = {
    racesByMonth: MonthRaces[]
    now: number
    nextRaceRound: number
    openingRound: number 
}

export default function MainCalendarContent({ racesByMonth, now, nextRaceRound, openingRound }: MCCProps) {

    const { data } = useFetch<MRDataRaces>("https://api.jolpi.ca/ergast/f1/current/results/1/")

    const raceResults = data?.MRData.RaceTable.Races ?? [];

    const monthSectionProps = { raceResults, now, nextRaceRound, openingRound }

    return (
        <div className="max-w-7xl mx-auto pt-2 pb-10 sm:pt-4 sm:pb-16 px-4 sm:px-8">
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