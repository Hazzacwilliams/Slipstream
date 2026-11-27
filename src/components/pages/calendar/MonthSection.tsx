import type { MonthRaces, Races, TimeFormat } from "../../../api/types"
import { monthNameColour } from "../../styling/teamColours"
import { monthStatus, raceStatus } from "../../utils/calendar"
import RaceRow from "./RaceRow"

type MSProps = {
    raceResults: Races[]
    nextRaceCountdown: TimeFormat
    nextRoundInt: number
    raceMonth: MonthRaces
}

export default function MonthSection({ raceResults, nextRaceCountdown, nextRoundInt, raceMonth }: MSProps) {


    const monthStatusVar = monthStatus(raceMonth, nextRoundInt)
    const plural = raceMonth.races.length === 1 ? "race" : "races"

    return (
        <div  id={raceMonth.month} className="flex flex-row py-6 border-b border-b-neutral-800 gap-8">
            <div className="w-50 flex flex-col shrink-0">
                <span className={`font-barlow text-[44px] font-extrabold italic uppercase pt-4 pb-1 ${monthNameColour[monthStatusVar]}`}>{raceMonth.month}</span>
                <span className="text-sm text-neutral-400">{raceMonth.races.length} {plural}</span>
            </div>
            <ol className="divide-y divide-neutral-800 w-full">
                {raceMonth.races.map(race => {
                    const status = raceStatus(parseInt(race.round), nextRoundInt)
                    const winner = raceResults.find(r => r.round === race.round)?.Results?.[0];
                    const raceRowProps = { race, nextRaceCountdown, status, winner }
                    return (
                        <RaceRow key={race.round} {...raceRowProps} />
                    )
                })}
            </ol>
        </div>
    )

}