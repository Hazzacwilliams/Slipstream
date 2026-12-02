import type { MonthRaces, Races } from "../../../api/types"
import { monthNameColour } from "../../styling/teamColours"
import { monthStatus, raceStatus } from "../../utils/calendar"
import RaceRow from "./RaceRow"

type MSProps = {
    raceResults: Races[]
    now: number
    nextRaceRound: number
    raceMonth: MonthRaces
    openingRound: number
}

export default function MonthSection({ raceResults, now, nextRaceRound, raceMonth, openingRound }: MSProps) {


    const monthStatusVar = monthStatus(raceMonth, nextRaceRound)
    const plural = raceMonth.races.length === 1 ? "race" : "races"

    return (
        <div  id={raceMonth.month} className="flex flex-col lg:flex-row pt-5 pb-2 sm:py-6 border-b border-b-neutral-800 gap-2 lg:gap-8">
            <div className="lg:w-50 flex flex-row sm:flex-col shrink-0 max-sm:justify-between max-sm:items-baseline">
                <span className={`font-barlow text-[28px] sm:text-[44px] leading-8 sm:leading-none font-extrabold italic uppercase lg:pt-4 lg:pb-1 ${monthNameColour[monthStatusVar]}`}>{raceMonth.month}</span>
                <span className="text-[13px] sm:text-sm text-neutral-400">{raceMonth.races.length} {plural}</span>
            </div>
            <ol className="divide-y divide-neutral-800 w-full">
                {raceMonth.races.map(race => {
                    const status = raceStatus(parseInt(race.round), nextRaceRound)
                    const winner = raceResults.find(r => r.round === race.round)?.Results?.[0];
                    const raceRowProps = { race, now, status, winner, openingRound }
                    return (
                        <RaceRow key={race.round} {...raceRowProps} />
                    )
                })}
            </ol>
        </div>
    )

}