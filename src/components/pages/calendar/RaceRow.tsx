import type { Races, Results, Status, TimeFormat } from "../../../api/types";
import { toDate, toDateFormatter } from "../../utils/dateTime";
import { formatRaceWeekendDates } from "../../utils/calendar";
import { ChevronDown } from "../../icons/Icons";
import RaceStatus from "./RaceStatus";
import { useState } from "react";
import RaceDetails from "./RaceDetails";

type RRProps = {
    race: Races
    nextRaceCountdown: TimeFormat
    status: Status
    winner?: Results
}

export default function RaceRow({ race, nextRaceCountdown, status, winner }: RRProps) {

    const [isOpen, setIsOpen] = useState(status === "current");

    const textColour = status === "finished" ? "text-neutral-400" : "text-neutral-100"
    const raceStatusProps = { race, nextRaceCountdown, status, winner }

    return (
        <li className={`${isOpen ? "bg-neutral-900 p-6" : "py-4"} ${status === "current" ? "border-t-4 border-t-red-600" : ""}`}>
            <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} className="grid grid-cols-[112px_minmax(0,1fr)_220px_24px] items-center gap-6 w-full text-left cursor-pointer group">
                <span className="flex flex-col">
                    <span className={`font-barlow text-4xl/10 font-extrabold tabular-nums ${textColour}`}>{toDateFormatter(toDate(race.FirstPractice), { day: "2-digit" })}&ndash;{toDateFormatter(toDate(race), { day: "2-digit" })}</span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">{formatRaceWeekendDates(race)}</span>
                </span>
                <span className="flex flex-col">
                    <span className="flex flex-row items-center gap-3 mb-1">
                        <span className={`font-barlow text-3xl/8 font-extrabold italic uppercase tracking-wide ${textColour}`}>{race.raceName.replace(" Grand Prix", "")}</span>
                        {race.Sprint && <span className="border border-neutral-600 py-0.5 px-2 text-xs font-bold uppercase tracking-widest text-neutral-300">Sprint</span>}
                    </span>
                    <span className="text-sm text-neutral-400">Round {race.round} · {race.Circuit.circuitName} · {race.Circuit.Location.locality}, {race.Circuit.Location.country}</span>
                </span>
                <span className="flex flex-col items-end">
                    <RaceStatus {...raceStatusProps} />
                </span>
                <span>
                    <ChevronDown className={`size-6 text-neutral-400 group-hover:text-neutral-100 transition duration-200 ${isOpen ? "rotate-180": ""}`} />
                </span>
            </button>
            {isOpen &&
                <div className="mt-5 border-t border-neutral-800 pt-5">
                    <RaceDetails status={status} race={race}/>
                </div>
            }
        </li>
    )
}