import type { Races } from "../../../api/types";

type SPBProps = {
    raceCalendar: Races[]
    currentRace?: Races
}

export default function SeasonProgressBar({raceCalendar, currentRace}: SPBProps) {

    const currentRound = currentRace?.round === undefined ? Infinity : parseInt(currentRace.round);

    return (
        <div className="flex flex-row justify-evenly gap-1 px-1 pb-2.5">
            {raceCalendar.map(race => (
                <span key={race.round} className={`h-3.5 -skew-x-12 flex flex-auto ${race.raceName === currentRace?.raceName ? "bg-neutral-100" : parseInt(race.round) < currentRound ? "bg-red-600" : "bg-neutral-800"}`}></span>
            ))}

        </div>
    )
}