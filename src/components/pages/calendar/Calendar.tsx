import type { MRDataRaces } from "../../../api/types"
import { useFetch } from "../../../hooks/useFetch"
import TopBand from "./TopBand";
import { toDate } from "../../utils/dateTime";
import MainCalendarContent from "./MainCalendarContent";
import { groupRaceByMonth, raceMonth } from "../../utils/calendar";
import { useNow } from "../../../hooks/useNow";

export default function Calendar() {

    const { data, loading, error } = useFetch<MRDataRaces>("https://api.jolpi.ca/ergast/f1/current/races/");

    const raceCalendar = data?.MRData.RaceTable.Races ?? [];
    const now = useNow();

    if (loading || now === null) return <p>Loading races..</p>
    if (error) return <p>Unable to fetch races...</p>

    
    const nextRace = raceCalendar.find(race => toDate(race).getTime() > now)
    if (nextRace === undefined) return (<p>End of season! Come back next year!</p>)

    const raceMonths = raceCalendar.map(race => raceMonth(race));
    const racesByMonth = groupRaceByMonth(raceCalendar);

    const calendarInfo = { nextRace, raceCalendar, raceMonths, racesByMonth };

    return (
        <div className="bg-neutral-950 ">
            <TopBand {...calendarInfo} />
            <MainCalendarContent racesByMonth={racesByMonth} nextRace={nextRace} now={now} />
        </div>
    )
}