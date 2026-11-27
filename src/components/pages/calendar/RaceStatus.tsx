import type { Races, Results, Status, TimeFormat } from "../../../api/types"
import { toDateFormatter, toDate } from "../../utils/dateTime"
import { teamColour } from "../../styling/teamColours";

type RSProps = {
    winner?: Results
    status: Status
    race: Races
    nextRaceCountdown: TimeFormat
}

export default function RaceStatus({ winner, status, race, nextRaceCountdown }: RSProps) {

    if (status === "current") {
        const { days, hours, minutes } = nextRaceCountdown;
        return (
            <>
                <span className="text-xs font-semibold uppercase tracking-widest text-red-500">Lights out in</span>
                <span className="font-barlow text-[28px] font-extrabold tabular-nums ">{days}d {hours}h {minutes}m</span>
            </>
        )
    }

    if (status === "upcoming") {
        return (
            <>
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">Race day</span>
                <span className="text-base font-semibold">{toDateFormatter(toDate(race), { weekday: "short", day: "numeric", month: "short" })}</span>
            </>
        )
    }

    if (!winner) return null

    const colourForTeam = teamColour[winner.Constructor.constructorId] ?? '#a3a3a3';

    return (
        <>
            <span className="flex flex-row items-center gap-2">
                <span className="w-1 h-5.5 -skew-x-12" style={{ backgroundColor: colourForTeam }}></span>
                <span className="font-barlow text-2xl font-extrabold italic tracking-wide ">{winner.Driver.code}</span>
            </span>
            <span className="text-sm text-neutral-400">Won by {winner.Driver.givenName} {winner.Driver.familyName}</span>
        </>
    )
}