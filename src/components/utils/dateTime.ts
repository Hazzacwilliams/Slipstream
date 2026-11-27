import type { Races, Session, SessionTime, TimeFormat } from "../../api/types";

export function toDate(session: SessionTime): Date {
    return new Date(`${session.date}T${session.time}`);
}

export function toSessions(name: string, time?: SessionTime): Session[] {
    if(!time) return []
    return [{name, start: toDate(time)}]
}

export function toProgressLabel(race: Races): string {
    if (!race) return ""
    const round = `R${race.round}`;
    const locality = race.Circuit.Location.locality;
    const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" }).format(toDate(race))

    return `${round} • ${locality} • ${date}`;
}

export function toDateFormatter(date: Date, options: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat("en-GB", options).format(date);
}

export function timeToRaceFormatter(session: SessionTime, now: number): TimeFormat {

    const remaining = toDate(session).getTime() - now;

    const totalSeconds = Math.floor(remaining / 1000)
    const days = Math.floor(totalSeconds / (60 * 60 * 24))
    const hours = Math.floor(totalSeconds / (60 * 60) % 24)
    const minutes = Math.floor(totalSeconds / 60 % 60)
    const seconds = Math.floor(totalSeconds % 60)

    return { days: String(days), hours: String(hours), minutes: String(minutes), seconds: String(seconds) };
}
