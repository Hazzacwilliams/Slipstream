import type { Races } from "../../../api/types";

type SPBProps = {
    raceCalendar: Races[]
    currentRace?: Races
}

export default function SeasonProgressBar({raceCalendar, currentRace}: SPBProps) {

    const currentRound = currentRace?.round === undefined ? Infinity : parseInt(currentRace?.round);
    const label = currentRace ? `${currentRound - 1} of ${raceCalendar.length} rounds complete. Next is round ${currentRound ? currentRound : raceCalendar.length}, the ${currentRace?.raceName}.` : "Season Over!"


    return (
        <div className="flex flex-row justify-evenly gap-0.75 sm:gap-1 px-0.5 sm:px-1 pb-2 sm:pb-2.5" role="img" aria-label={label}>
            {raceCalendar.map(race => (
                <span key={race.round} className={`h-2.5 sm:h-3.5 -skew-x-12 flex flex-auto ${race.raceName === currentRace?.raceName ? "bg-neutral-100" : parseInt(race.round) < currentRound ? "bg-red-600" : "bg-neutral-800"}`} aria-hidden="true"></span>
            ))}

        </div>
    )
}