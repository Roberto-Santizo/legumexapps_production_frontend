import { captureTypeDescriptions, captureTypeLabels } from "@/features/capture-fields/capture-fields";
import { MoonIcon, SunIcon } from "lucide-react";
import { isMorningShift, lineShiftLabel, lineWildcardLabel, lineSupervisorLabel, type Line } from "@/features/lines/lines";

type Props = {
    line: Line;
}

export function LineHeader({ line }: Props) {
    return (
        <header className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface xl:flex-row xl:items-stretch">
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-5 py-4">
                <span className="font-mono text-[12px] font-semibold tracking-wide text-brand">{line.code}</span>
                <h1 className="text-[20px] sm:truncate sm:text-[22px] font-semibold tracking-tight text-ink">{line.name}</h1>
            </div>
            <dl className="-ml-px grid grid-cols-2 xl:ml-0 border-t border-line text-sm sm:grid-cols-3 xl:grid-cols-6 xl:border-l xl:border-t-0 [&>div+div]:border-l [&>div+div]:border-line">
                <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5">
                    <dt className="text-[11px] text-ink-subtle">Familia de captura</dt>
                    <dd className="font-medium text-ink" title={captureTypeDescriptions[line.capture_type]}>{captureTypeLabels[line.capture_type]}</dd>
                </div>
                <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5">
                    <dt className="text-[11px] text-ink-subtle">Turno</dt>
                    <dd className="inline-flex items-center gap-1.5 font-medium text-ink">{isMorningShift(line.shift) ? <SunIcon className="size-4 text-ink-subtle" /> : <MoonIcon className="size-4 text-ink-subtle" />}{lineShiftLabel(line.shift)}</dd>
                </div>
                <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5">
                    <dt className="text-[11px] text-ink-subtle">Tipo</dt>
                    <dd className="font-medium text-ink">{lineWildcardLabel(line.is_wildcard)}</dd>
                </div>
                <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5">
                    <dt className="text-[11px] text-ink-subtle">Supervisor</dt>
                    <dd className={`font-medium ${line.supervisor_code ? 'font-mono text-ink' : 'text-ink-subtle'}`}>{lineSupervisorLabel(line.supervisor_code)}</dd>
                </div>
                <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5">
                    <dt className="text-[11px] text-ink-subtle">Actividades</dt>
                    <dd className="font-mono font-medium tabular-nums text-ink">{line.activities}</dd>
                </div>
                <div className="flex flex-col justify-center gap-0.5 px-5 py-3.5">
                    <dt className="text-[11px] text-ink-subtle">Posiciones</dt>
                    <dd className="font-mono font-medium tabular-nums text-ink">{line.positions}</dd>
                </div>
            </dl>
        </header>
    )
}
