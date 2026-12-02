import type { Races, Results, Status } from "../../../api/types"
import { toDateFormatter, toDate, timeToRaceFormatter } from "../../utils/dateTime"
import { teamColourFor } from "../../styling/teamColours";

type RSProps = {
    winner?: Results
    status: Status
    race: Races
    now: number
}

export default function RaceStatus({ winner, status, race, now }: RSProps) {

    if (status === "current") {
        const { days, hours, minutes } = timeToRaceFormatter(race, now);;
        return (
            <>
                <span className="text-xs font-semibold uppercase tracking-widest text-red-500 hidden sm:inline">Lights out in</span>
                <span className="font-barlow text-[28px] font-extrabold tabular-nums hidden sm:inline">{days}d {hours}h {minutes}m</span>
            </>
        )
    }

    if (status === "upcoming") {
        return (
            <>
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 hidden sm:inline">Race day</span>
                <span className="text-base font-semibold hidden sm:inline">{toDateFormatter(toDate(race), { weekday: "short", day: "numeric", month: "short" })}</span>
            </>
        )
    }

    if (!winner) return null

    const colourForTeam = teamColourFor(winner.Constructor.constructorId);

    return (
        <>
            <span className="flex flex-row items-center gap-1.5 sm:gap-2">
                <span className="w-1 h-4.5 sm:h-5.5 -skew-x-12" style={{ backgroundColor: colourForTeam }}></span>
                <span className="font-barlow text-lg sm:text-2xl font-extrabold italic tracking-wide ">{winner.Driver.code}</span>
            </span>
            <span className="text-sm text-neutral-400 hidden sm:inline">Won by {winner.Driver.givenName} {winner.Driver.familyName}</span>
        </>
    )
}