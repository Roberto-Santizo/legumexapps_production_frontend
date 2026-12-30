import { ErrorComponent, Loading, usePermissions } from "@/features/shared/shared";
import { ModalCreateWeeklyPlanTaskObservation, WeeklyPlanTaskObservationsPanel } from "@/features/weekly-plan-task-observations/weekly-plan-task-observations";
import { ModalUpdateWeeklyPlanTaskPerformanceRecord } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { ModalUpdateWeeklyPlanTaskLotRecord } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import { ModalUpdateWeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import { WeeklyPlanTaskGrnRecordsPanel } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { useLineByCode } from "@/features/lines/lines";
import { WeeklyPlanTaskEmployeesRoster } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";
import { getTimeoutsAccess, ModalEndWeeklyPlanTaskTimeout, ModalUpdateWeeklyPlanTaskTimeout, WeeklyPlanTaskTimeoutsPanel } from "@/features/weekly-plan-task-timeouts/weekly-plan-task-timeouts";
import { WeeklyPlanTaskCaptureRecordsPanel, WeeklyPlanTaskHeader, WeeklyPlanTaskProductionProgress, weeklyPlanTaskProvider, WeeklyPlanTaskSummaryAside } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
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
    const timeoutsAccess = getTimeoutsAccess(data?.status ?? 0, hasPermission('weekly-plan-tasks.execute'));

    if (isLoading) return <Loading />
    if (isError) return <ErrorComponent message={error.message} />
    if (data) return (
        <div className="space-y-6">
            <WeeklyPlanTaskHeader task={data} />

            <div className="grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)] xl:items-start">
                <WeeklyPlanTaskSummaryAside task={data} />

                <div className="min-w-0 space-y-8">
                    <WeeklyPlanTaskProductionProgress task={data} captureType={captureType} />
                    {captureType === 'product' && <WeeklyPlanTaskGrnRecordsPanel weeklyPlanTaskId={id!} />}
                    <WeeklyPlanTaskCaptureRecordsPanel task={data} captureType={captureType} isLoading={line.isLoading} />
                    <WeeklyPlanTaskEmployeesRoster taskId={id!} lineCode={data.line_code} editable={false} />
                    <WeeklyPlanTaskTimeoutsPanel weeklyPlanTaskId={id!} access={timeoutsAccess} />
                    <WeeklyPlanTaskObservationsPanel weeklyPlanTaskId={id!} />
                </div>
            </div>

            <ModalCreateWeeklyPlanTaskObservation />
            <ModalUpdateWeeklyPlanTaskPerformanceRecord />
            <ModalUpdateWeeklyPlanTaskLotRecord />
            <ModalUpdateWeeklyPlanTaskProductRecord />
            <ModalEndWeeklyPlanTaskTimeout />
            <ModalUpdateWeeklyPlanTaskTimeout weeklyPlanTaskId={id!} datesOnly={timeoutsAccess === 'dates'} />
        </div>
    )
}
