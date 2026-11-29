import type { MRDataRaces } from "../../../api/types"
import { useFetch } from "../../../hooks/useFetch"
import TopBand from "./TopBand";
import { toDate } from "../../utils/dateTime";
import MainCalendarContent from "./MainCalendarContent";
import { groupRaceByMonth } from "../../utils/calendar";
import { useNow } from "../../../hooks/useNow";

export default function Calendar() {

    const { data, loading, error } = useFetch<MRDataRaces>("https://api.jolpi.ca/ergast/f1/current/races/");

    const raceCalendar = data?.MRData.RaceTable.Races ?? [];
    const now = useNow();

    if (loading || now === null) return <p>Loading races..</p>
    if (error) return <p>Unable to fetch races...</p>

    
    const nextRace = raceCalendar.find(race => toDate(race).getTime() > now) 

    const racesByMonth = groupRaceByMonth(raceCalendar);

    const nextRaceRound = nextRace?.round === undefined ? Infinity : parseInt(nextRace.round);
    const openingRound = nextRaceRound === Infinity ? parseInt(raceCalendar[raceCalendar.length - 1].round) : nextRaceRound;

    const topBandProps = { nextRace, raceCalendar, racesByMonth, nextRaceRound };
    const mainCalendarContentProps = { racesByMonth, now, nextRaceRound, openingRound }

    return (
        <div className="bg-neutral-950 ">
            <TopBand {...topBandProps} />
            <MainCalendarContent {...mainCalendarContentProps} />
        </div>
    )
}