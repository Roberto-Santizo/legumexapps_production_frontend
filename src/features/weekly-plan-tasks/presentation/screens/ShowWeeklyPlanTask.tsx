import { ErrorComponent, Loading, TimelineStep, usePermissions } from "@/features/shared/shared";
import { ModalCreateWeeklyPlanTaskObservation, WeeklyPlanTaskObservationsPanel } from "@/features/weekly-plan-task-observations/weekly-plan-task-observations";
import { ModalUpdateWeeklyPlanTaskPerformanceRecord, PoundsProgressMeter } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { ModalUpdateWeeklyPlanTaskLotRecord } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import { ModalUpdateWeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { useLineByCode } from "@/features/lines/lines";
import { WeeklyPlanTaskEmployeesRoster } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";
import { ModalEndWeeklyPlanTaskTimeout, ModalUpdateWeeklyPlanTaskTimeout, TimeoutHoursStat, WeeklyPlanTaskTimeoutsPanel } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import { formatUtcDateTime, getRecordedPoundsLabel, PoundsStat, ProductionMeter, WeeklyPlanTaskCaptureRecordsPanel, WeeklyPlanTaskHeader, weeklyPlanTaskProvider } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowWeeklyPlanTask() {
    const { id } = useParams();
    const { hasPermission } = usePermissions();

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['getWeeklyPlanTaskById', id],
        queryFn: () => weeklyPlanTaskProvider.getWeeklyPlanTaskById(id!),
        retry: false
    });

    const line = useLineByCode(data?.line_code ?? '');
    const captureType = line.data?.capture_type;

    if (isLoading) return <Loading />
    if (isError) return <ErrorComponent message={error.message} />
    if (data) return (
        <div className="space-y-6">
            <WeeklyPlanTaskHeader task={data} />

            <section className="space-y-3">
                <h2 className="text-sm font-semibold text-ink">Avance de producción</h2>

                <div className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    <ProductionMeter label="Cajas" unit="cajas" produced={data.produced_boxes} planned={data.boxes} />
                    <ProductionMeter label="Pallets" unit="pallets" produced={data.produced_pallets} planned={data.pallets} />
                    <PoundsProgressMeter recorded={data.recorded_pounds} planned={data.planned_pounds} label={getRecordedPoundsLabel(captureType)} />
                </div>

                <div className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface xl:grid-cols-4 xl:divide-x xl:divide-y-0">
                    <div className="flex items-baseline justify-between gap-3 px-5 py-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">Horas</p>
                        <p className="font-mono text-lg text-ink">{data.hours}</p>
                    </div>

                    <TimeoutHoursStat timeoutHours={data.timeout_hours} stopped={data.open_timeout_id !== null} />

                    <PoundsStat label="Libras pesadas" pounds={data.weighed_pounds} />

                    <PoundsStat label="Libras de desecho" pounds={data.waste_pounds} />
                </div>
            </section>

            <section className="space-y-3">
                <h2 className="text-sm font-semibold text-ink">Ejecución</h2>

                <div className="overflow-hidden rounded-xl border border-line bg-surface">
                    <div className="flex flex-col divide-y divide-line sm:flex-row sm:divide-x sm:divide-y-0">
                        <TimelineStep label="Programada" date={data.operation_date_string} />
                        <TimelineStep label="Inicio" date={formatUtcDateTime(data.start_date)} />
                        <TimelineStep label="Fin" date={formatUtcDateTime(data.end_date)} />
                    </div>
                </div>
            </section>

            <WeeklyPlanTaskCaptureRecordsPanel task={data} captureType={captureType} isLoading={line.isLoading} />

            <WeeklyPlanTaskEmployeesRoster taskId={id!} lineSkuId={data.line_sku_id} editable={false} />

            <WeeklyPlanTaskTimeoutsPanel weeklyPlanTaskId={id!} editable={data.status === 4 && hasPermission('weekly-plan-tasks.execute')} />

            <WeeklyPlanTaskObservationsPanel weeklyPlanTaskId={id!} />

            <ModalCreateWeeklyPlanTaskObservation />

            <ModalUpdateWeeklyPlanTaskPerformanceRecord />

            <ModalUpdateWeeklyPlanTaskLotRecord />

            <ModalUpdateWeeklyPlanTaskProductRecord />

            <ModalEndWeeklyPlanTaskTimeout />

            <ModalUpdateWeeklyPlanTaskTimeout weeklyPlanTaskId={id!} />
        </div>
    )
}
