import type { Races } from "../../../api/types";
import { toDate, toProgressLabel } from "../../utils/dateTime";
import SeasonProgressBar from "./SeasonProgressBar";

type TopBandProps = {
    nextRace: Races
    raceCalendar: Races[]
    raceMonths: string[]
}

export default function TopBand({ nextRace, raceCalendar, raceMonths }: TopBandProps) {

    const currentSeason = raceCalendar[0].season
    const totalRounds = raceCalendar.length;
    const totalSprints = raceCalendar.filter(race => race.Sprint).length;
    const currentRaceRound = nextRace?.round ? parseInt(nextRace.round) - 1 : "-";
    const raceMonthsSorted = [...new Set(raceMonths)];
    const currentRaceMonthIndex = raceMonthsSorted.indexOf(new Intl.DateTimeFormat("en-GB", { month: "long" }).format(toDate(nextRace)));


    return (
        <section className="w-full bg-neutral-900 border-b border-b-neutral-800 ">
            <div className="m-w-7xl mx-auto pt-10 pb-8 px-8 flex flex-col gap-7 ">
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
                    {raceMonthsSorted.map(month => (
                        <a key={month} href={`#${month}`} className={`font-barlow text-lg font-bold uppercase tracking-wider py-1.5 px-2.5 -skew-x-12 ${raceMonthsSorted.indexOf(month) < currentRaceMonthIndex ? "text-neutral-400" : raceMonthsSorted.indexOf(month) > currentRaceMonthIndex ? "text-neutral-100" : "bg-red-600 text-white"}`}>{month.slice(0, 3)}</a>
                    ))}
                </div>
            </div>
        </section>
    )
}