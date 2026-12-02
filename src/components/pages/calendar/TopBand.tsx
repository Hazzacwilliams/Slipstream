import type { MonthRaces, Races } from "../../../api/types";
import { monthNameLinkColour } from "../../styling/teamColours";
import { monthStatus } from "../../utils/calendar";
import { toDate, toDateFormatter, toProgressLabel } from "../../utils/dateTime";
import SeasonProgressBar from "./SeasonProgressBar";

type TopBandProps = {
    nextRace?: Races
    raceCalendar: Races[]
    racesByMonth: MonthRaces[]
    nextRaceRound: number
}

export default function TopBand({ nextRace, raceCalendar, racesByMonth, nextRaceRound }: TopBandProps) {

    const currentSeason = raceCalendar[0].season
    const totalRounds = raceCalendar.length;
    const totalSprints = raceCalendar.filter(race => race.Sprint).length;
    const currentRaceRound = nextRace?.round ? parseInt(nextRace.round) - 1 : totalRounds;
    

    return (
        <section className="w-full bg-neutral-900 border-b border-b-neutral-800 ">
            <div className="max-w-7xl mx-auto pt-7 sm:pt-10 pb-4 sm:pb-8 px-4 sm:px-8 flex flex-col gap-5 sm:gap-7 ">
                <div className="flex flex-row justify-between items-baseline flex-wrap gap-4 sm:gap-10">
                    <div>
                        <h1 className="font-barlow text-[40px] sm:text-[56px] leading-none font-extrabold italic uppercase mb-2"><span className="text-neutral-100">{currentSeason} </span><span className="text-red-500">Calendar</span></h1>
                        <div className="text-sm sm:text-base text-neutral-400">
                            <span>{totalRounds} rounds · </span>
                            <span>
                                {totalSprints}
                                <span className="sm:hidden"> sprints </span>
                                <span className="hidden sm:inline"> sprint weekends </span>
                                 · </span>
                            <span className="sm:hidden">local time</span>
                            <span className="hidden sm:inline">dates in your local time</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end ml-auto">
                        <div className="font-barlow text-4xl sm:text-5xl leading-10 sm:leading-none font-extrabold tabular-nums mb-0.5 sm:mb-1">
                            <span>{currentRaceRound}</span>
                            <span className="text-neutral-500">/{totalRounds}</span>
                        </div>
                        <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-neutral-400">
                            <span className="sm:hidden">complete</span>
                            <span className="hidden sm:inline">Rounds complete</span>
                        </div>
                    </div>
                </div>

                <div>
                    <SeasonProgressBar raceCalendar={raceCalendar} currentRace={nextRace} />
                    <div className="flex flex-row justify-between text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        <span className="sm:hidden">{toDateFormatter(toDate(raceCalendar[0]), {day: "numeric", month: "short"})}</span>
                        <span className="sm:hidden">{toDateFormatter(toDate(raceCalendar[raceCalendar.length - 1]), {day: "numeric", month: "short"})}</span>
                        <span className="hidden sm:inline">{toProgressLabel(raceCalendar[0])}</span>
                        <span className="hidden sm:inline">{toProgressLabel(raceCalendar[raceCalendar.length - 1])}</span>
                    </div>
                </div>

                <div className="flex flex-row gap-1 overflow-x-auto w-full sm:flex-wrap">
                    {racesByMonth.map(month => {
                        const status = monthStatus(month, nextRaceRound)
                        return (
                            <a key={month.month} href={`#${month.month}`} className={`flex justify-center items-center font-barlow text-lg font-bold uppercase tracking-wider sm:py-1.5 px-3 sm:px-2.5 -skew-x-12 min-h-11 shrink-0 ${monthNameLinkColour[status]}`}>{month.month.slice(0, 3)}</a>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}