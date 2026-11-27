import type { MonthRaces, Races, Status } from "../../api/types";
import { toDate, toDateFormatter } from "./dateTime";

export function raceMonth(race: Races): string {
    const raceMonth = new Intl.DateTimeFormat("en-GB", { month: "long" }).format(toDate(race));
    return raceMonth;
}

export function groupRaceByMonth(raceCalendar: Races[]): MonthRaces[] {

    const allMonths = raceCalendar.map(race => raceMonth(race));
    const raceMonths = [...new Set(allMonths)]

    const racesByMonth = raceMonths.map(month => ({
        month, races: raceCalendar.filter(race => raceMonth(race) === month)
    }))

    return racesByMonth;
}

export function monthStatus(monthGroup: MonthRaces, nextRaceRound: number): Status {
    if (monthGroup.races.some(race => parseInt(race.round) === nextRaceRound)) return "current"
    if (monthGroup.races.every(race => parseInt(race.round) < nextRaceRound)) return "finished"
    return "upcoming";
}

export function raceStatus(raceRound: number, nextRaceRound: number): Status {
    if (raceRound === nextRaceRound) return "current"
    if (raceRound < nextRaceRound) return "finished"
    return "upcoming"
}

export function formatRaceWeekendDates(race: Races): string {
    const fp1Date = toDateFormatter(toDate(race.FirstPractice), { month: "short" });
    const raceDate = toDateFormatter(toDate(race), { month: "short" });

    if (fp1Date !== raceDate) return `${fp1Date} - ${raceDate}`

    return raceDate
}
