import type { MRDataRaces, Races } from "../../../api/types";
import { useFetch } from "../../../hooks/useFetch"
import { teamColourFor } from "../../styling/teamColours";
import Pole from "./Pole";
import ResultFact from "./ResultFact";
import SprintWinner from "./SprintWinner";

type RRProps = {
    round: string
    race: Races
}

export default function RaceResults({ round, race }: RRProps) {

    const { data, loading, error } = useFetch<MRDataRaces>(`https://api.jolpi.ca/ergast/f1/current/${round}/results/`);

    if (loading) return <p className="text-sm text-neutral-400">Loading race results...</p>
    if (error) return <p className="text-sm text-neutral-400">Results unavailable right now</p>

    const results = data?.MRData.RaceTable.Races[0]?.Results ?? [];
    const podium = results.slice(0, 3);

    const fastestLap = results.find(driver => driver.FastestLap?.rank === "1");

    const fLProps = fastestLap?.FastestLap ? {
        label: "Fastest Lap",
        colour: teamColourFor(fastestLap.Constructor.constructorId),
        code: fastestLap.Driver.code,
        surname: fastestLap.Driver.familyName,
        time: fastestLap.FastestLap.Time.time,
        note: `Lap ${fastestLap.FastestLap.lap} of ${results[0].laps}`
    } : undefined;


    return (
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-0 sm:gap-8">
            <div className="sm:col-span-3 lg:col-span-1 mb-4 sm:mb-0">
                <div className="flex justify-between text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">
                    <span>Podium</span>
                    <span>{podium[0]?.laps} Laps</span>
                </div>
                {podium?.map(result => (
                    <div key={result.Driver.code} className="grid grid-cols-[20px_minmax(0,1fr)_auto] sm:grid-cols-[28px_minmax(0,1fr)_auto] gap-3 items-center py-2 sm:py-2.5 border-t border-neutral-800">
                        <span className={`font-barlow text-xl sm:text-2xl font-extrabold italic ${result.position === "1" ? "text-red-500" : "text-neutral-100"}`}>{result.position}</span>
                        <span className="flex flex-row gap-2.5 items-center">
                            <span className="w-1 h-4.5 sm:h-5 -skew-x-12" style={{ backgroundColor: teamColourFor(result.Constructor.constructorId) }}></span>
                            <span className="font-barlow text-[18px] sm:text-xl font-extrabold italic tracking-wide">{result.Driver.code}</span>
                            <span className="flex flex-col">
                                <span className="text-sm font-semibold hidden sm:inline">{result.Driver.givenName} {result.Driver.familyName}</span>
                                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-neutral-400">{result.Constructor.name}</span>
                            </span>
                        </span>
                        <span className={`text-sm font-semibold tabular-nums ${result.position === "1" ? "text-neutral-100" : "text-neutral-400"}`}>{result.Time?.time}</span>
                    </div>
                ))}
            </div>
            <Pole round={round} race={race} />
            { fLProps &&
                <ResultFact {...fLProps} />
            } { !fLProps &&
                <span>No fastest lap recorded for this race..</span>
            }
            {race.Sprint &&
                <SprintWinner round={round} race={race} />
            }
        </div>
    )
}