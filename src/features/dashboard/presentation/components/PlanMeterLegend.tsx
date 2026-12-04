import { getPendingPattern } from "@/features/dashboard/dashboard";

export function PlanMeterLegend() {
    return (
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
            <li className="flex items-center gap-1.5">
                <span className="h-2 w-3.5 rounded-sm bg-brand" aria-hidden="true" />
                Registrado
            </li>
            <li className="flex items-center gap-1.5">
                <span className="h-2 w-3.5 rounded-sm bg-canvas" style={{ backgroundImage: getPendingPattern(4) }} aria-hidden="true" />
                Pendiente
            </li>
            <li className="flex items-center gap-1.5">
                <span className="h-2 w-3.5 rounded-sm bg-brand-ink" aria-hidden="true" />
                Sobre el plan
            </li>
            <li className="flex items-center gap-1.5">
                <span className="h-3 w-0.5 rounded-full bg-ink" aria-hidden="true" />
                Plan
            </li>
        </ul>
    );
}
