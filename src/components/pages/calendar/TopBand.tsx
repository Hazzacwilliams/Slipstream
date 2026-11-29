import type { MonthRaces, Races } from "../../../api/types";
import { monthNameLinkColour } from "../../styling/teamColours";
import { monthStatus } from "../../utils/calendar";
import { toProgressLabel } from "../../utils/dateTime";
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
            <div className="max-w-7xl mx-auto pt-10 pb-8 px-8 flex flex-col gap-7 ">
                <div className="flex flex-row justify-between items-end flex-wrap gap-10">
                    <div>
                        <h1 className="font-barlow text-[56px] leading-none font-extrabold italic uppercase mb-2"><span className="text-neutral-100">{currentSeason} </span><span className="text-red-500">Calendar</span></h1>
                        <div className="text-base text-neutral-400">
                            <span>{totalRounds} rounds • </span>
                            <span>{totalSprints} sprint weekends • </span>
                            <span>dates in your local time</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="font-barlow text-5xl leading-none font-extrabold tabular-nums mb-1">
                            <span>{currentRaceRound}</span>
                            <span className="text-neutral-500">/{totalRounds}</span>
                        </div>
                        <div className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                            <span>Rounds complete</span>
                        </div>
                    </div>
                </div>

                <div>
                    <SeasonProgressBar raceCalendar={raceCalendar} currentRace={nextRace} />
                    <div className="flex flex-row justify-between text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        <span>{toProgressLabel(raceCalendar[0])}</span>
                        <span>{toProgressLabel(raceCalendar[raceCalendar.length - 1])}</span>
                    </div>
                </div>

                <div className="flex flex-row gap-1 flex-wrap">
                    {racesByMonth.map(month => {
                        const status = monthStatus(month, nextRaceRound)
                        return (
                            <a key={month.month} href={`#${month.month}`} className={`font-barlow text-lg font-bold uppercase tracking-wider py-1.5 px-2.5 -skew-x-12 ${monthNameLinkColour[status]}`}>{month.month.slice(0, 3)}</a>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}