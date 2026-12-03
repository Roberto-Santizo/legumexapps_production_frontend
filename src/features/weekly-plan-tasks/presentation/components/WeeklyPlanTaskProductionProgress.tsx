import { PoundsProgressMeter } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { getRecordedPoundsLabel, ProductionMeter, type WeeklyPlanTask } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import type { CaptureType } from "@/features/capture-fields/capture-fields";

type Props = {
    task: WeeklyPlanTask;
    captureType?: CaptureType;
}

export function WeeklyPlanTaskProductionProgress({ task, captureType }: Props) {
    return (
        <section className="space-y-2.5">
            <h2 className="text-[13px] font-semibold text-ink">Avance de producción</h2>
            <div className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                <ProductionMeter label="Cajas" unit="cajas" produced={task.produced_boxes} planned={task.boxes} />
                <ProductionMeter label="Pallets" unit="pallets" produced={task.produced_pallets} planned={task.pallets} />
                <PoundsProgressMeter recorded={task.recorded_pounds} planned={task.planned_pounds} label={getRecordedPoundsLabel(captureType)} />
            </div>
        </section>
    )
}
