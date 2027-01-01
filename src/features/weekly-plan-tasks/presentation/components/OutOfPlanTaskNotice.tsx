import { Megaphone } from "lucide-react";

export function OutOfPlanTaskNotice() {
    return (
        <div role="note" className="flex items-center gap-3 border-b border-amber-200 bg-amber-50 px-4 py-3 sm:px-6">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                <Megaphone className="size-4" />
            </span>

            <p className="text-[13px] text-amber-900">
                <span className="font-semibold">Tarea fuera de planificación.</span> Se enviará una notificación general a todo el equipo.
            </p>
        </div>
    )
}
