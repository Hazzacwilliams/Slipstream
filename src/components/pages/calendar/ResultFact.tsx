
type RFProps = {
    label: string
    colour: string
    code: string
    surname: string
    time: string
    note: string
}

export default function ResultFact({ label, colour, code, surname, time, note }: RFProps) {

    return (
        <div>
            <span className="sm:hidden flex flex-row justify-between items-center gap-3 py-2 border-t border-t-neutral-800">
                <span className="flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 mb-0.5">{label}</span>
                    <span className="text-xs text-neutral-400">{note}</span>
                </span>

                <span className="flex flex-row items-center gap-2">
                    <span className="w-1 h-4.5 -skew-x-12" style={{ backgroundColor: colour }}></span>
                    <span className="font-barlow text-lg font-extrabold italic"> {code}</span>
                    <span className="text-sm font-semibold tabular-nums">{time}</span>
                </span>

            </span>

            <span className="hidden sm:flex sm:flex-col">
                <span className="border-b border-b-neutral-800 pb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2.5">{label}</span>
                <span className="grid grid-rows-3 gap-1">
                    <span className="flex flex-row items-center gap-2.5">
                        <span className="w-1 h-5 -skew-x-12" style={{ backgroundColor: colour }}></span>
                        <span className="font-barlow text-xl font-extrabold italic"> {code}</span>
                        <span className="text-sm text-neutral-400"> {surname}</span>
                    </span>
                    <span className="font-barlow text-[28px] leading-8 font-extrabold tabular-nums">{time}</span>
                    <span className="text-[13px] text-neutral-400">{note}</span>
                </span>
            </span>
        </div>
    )
}