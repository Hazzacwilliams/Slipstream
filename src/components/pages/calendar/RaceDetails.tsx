import { Link } from "react-router"
import type { Races, Status } from "../../../api/types"
import { timeToRaceFormatter, toDateFormatter, toSessions } from "../../utils/dateTime"
import RaceResults from "./RaceResults"

type RDProps = {
    status: Status
    race: Races
    now: number
}

export default function RaceDetails({ status, race, now }: RDProps) {

    const raceWeekendBreakdown = [
        ...toSessions("Practice 1", race.FirstPractice),
        ...toSessions("Practice 2", race.SecondPractice),
        ...toSessions("Sprint Qualifying", race.SprintQualifying),
        ...toSessions("Practice 3", race.ThirdPractice),
        ...toSessions("Sprint", race.Sprint),
        ...toSessions("Qualifying", race.Qualifying),
        ...toSessions("Race", race)
    ];

    if (status === "finished") {
        return (
            <RaceResults round={race.round} race={race} />
        )
    }

    const { days, hours, minutes } = timeToRaceFormatter(race, now);

    return (
        <div className="flex flex-col sm:flex-row justify-between sm:items-end flex-wrap sm:gap-8">
            {status === "current" &&
                <span className="flex flex-row justify-between items-baseline sm:hidden mb-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-red-500">Lights out in</span>
                    <span className="font-barlow text-2xl font-extrabold tabular-nums">{days}d {hours}h {minutes}m</span>
                </span>
            }
            <dl className="flex flex-col sm:flex-row sm:gap-4">
                {raceWeekendBreakdown.map(session => (
                    <div key={session.name} className="flex flex-row sm:flex-col max-sm:justify-between max-sm:items-center max-sm:py-2 max-sm:border-t border-t-neutral-800 gap-0.5 w-full sm:max-w-30">
                        <dt className="text-sm sm:text-xs font-semibold sm:uppercase sm:tracking-widest text-neutral-400">{toDateFormatter(session.start, { weekday: "short" })} · <span className={`${session.name === "Race" ? "max-sm:text-red-500 max-sm:font-bold" : "max-sm:text-neutral-100"}`}>{session.name}</span></dt>
                        <dd className={`sm:font-barlow text-sm sm:text-2xl font-semibold sm:font-extrabold tabular-nums ${session.name === "Race" ? "text-red-500" : "text-neutral-100"}`}>{toDateFormatter(session.start, { hour: "2-digit", minute: "2-digit" })}</dd>
                    </div>
                ))}
            </dl>
            {status === "current" &&
                <Link to={"/"} className="flex items-center gap-2 max-sm:w-full max-sm:justify-between text-sm font-semibold uppercase tracking-wider text-neutral-400 hover:text-neutral-100 border-t border-t-neutral-800 sm:border-t-0 min-h-11">Weekend and Forecast <span aria-hidden="true">→</span></Link>
            }
        </div>
    )
}