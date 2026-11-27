import { NavLink } from "react-router"
import type { Races, Status } from "../../../api/types"
import { toDateFormatter, toSessions } from "../../utils/dateTime"
import RaceResults from "./RaceResults"

type RDProps = {
    status: Status
    race: Races
}

export default function RaceDetails({ status, race }: RDProps) {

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
            <div className="flex flex-row justify-between">
                <RaceResults round={race.round} race={race}/>
            </div>
        )
    }

    return (
        <div className="flex flex-row justify-between items-end flex-wrap gap-8">
            <dl className="flex flex-row gap-4">
                {raceWeekendBreakdown.map(session => (
                    <div key={session.name} className="flex flex-col gap-0.5  max-w-30">
                        <dt className="text-xs font-semibold uppercase tracking-widest text-neutral-400">{toDateFormatter(session.start, { weekday: "short" })} · {session.name}</dt>
                        <dd className={`font-barlow text-2xl font-extrabold tabular-nums ${session.name === "Race" ? "text-red-500" : "text-neutral-100"}`}>{toDateFormatter(session.start, { hour: "2-digit", minute: "2-digit" })}</dd>
                    </div>
                ))}
            </dl>
            {status === "current" &&
                <NavLink to={"/"} className="text-sm font-semibold uppercase tracking-wider text-neutral-400 hover:text-neutral-100 min-h-11">Weekend and Forecast →</NavLink>
            }
        </div>
    )
}