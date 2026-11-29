export const teamColour: Record<string, string> = {
    alpine: "#FF87BC",
    aston_martin: "#229971",
    audi: "#F50537",
    cadillac: "#FFFFFF",
    ferrari: "#E8002D",
    haas: "#B6BABD",
    mclaren: "#FF8000",
    mercedes: "#27F4D2",
    rb: "#6692FF",
    red_bull: "#3671C6",
    williams: "#64C4FF"
}

const colourFallback = "#a3a3a3"

export function teamColourFor(constructorId?: string): string {
    if (!constructorId) return colourFallback;
    return teamColour[constructorId] || colourFallback;
}

export const podiumStepStyle: Record<string, string> = {
    "1": "h-18 sm:h-28 bg-red-600 text-white w-full",
    "2": "h-13 sm:h-20 bg-neutral-800 text-neutral-100",
    "3": "h-9 sm:h-14 bg-neutral-800 text-neutral-100"
}

export const podiumNumberSize: Record<string, string> = {
    "1": "text-4xl sm:text-5xl",
    "2": "text-3xl sm:text-4xl",
    "3": "text-2xl sm:text-3xl"
}

export const monthNameColour: Record<string, string> = {
    "finished": "text-neutral-500",
    "current": "text-red-500",
    "upcoming": "text-neutral-100"
}

export const monthNameLinkColour: Record<string, string> = {
    "finished": "text-neutral-400 hover:text-neutral-100",
    "current": "bg-red-600 text-white",
    "upcoming": "text-neutral-100" 
}