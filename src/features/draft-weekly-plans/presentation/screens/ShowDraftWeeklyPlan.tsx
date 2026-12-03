import { DataTableCard, getCurrentDate, getIsoWeekDates, Loading, parseDateValue, useNotification, usePermissions } from "@/features/shared/shared";
import { buildDraftPlanSummary, draftWeeklyPlanProvider, DraftWeeklyPlanSummaryCard } from "@/features/draft-weekly-plans/draft-weekly-plans";
import { DraftWeeklyPlanTasksSidebar } from "@/features/draft-weekly-plan-tasks/draft-weekly-plan-tasks";
import { useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";

const monthFormatter = new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'short' });

export function ShowDraftWeeklyPlan() {
    const { hasPermission } = usePermissions();
    const { id } = useParams();
    const notification = useNotification();

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['getDraftWeeklyPlanById', id],
        queryFn: () => draftWeeklyPlanProvider.getDraftWeeklyPlanById(id!)
    });

    const { data: hoursPerLine } = useQuery({
        queryKey: ['getHoursPerLineByDraftWeeklyPlanId', id],
        queryFn: () => draftWeeklyPlanProvider.getHoursPerLineByDraftWeeklyPlanId(id!)
    });

    const { data: packingMaterialNecessity } = useQuery({
        queryKey: ['getPackingMaterialNecessityById', id],
        queryFn: () => draftWeeklyPlanProvider.getPackingMaterialNecessityById(id!)
    });

    const { data: rawMaterialNecessity } = useQuery({
        queryKey: ['getRawNecessityById', id],
        queryFn: () => draftWeeklyPlanProvider.getRawNecessityById(id!)
    });

    const { mutate, isPending } = useMutation({
        mutationFn: () => draftWeeklyPlanProvider.confirmDraftWeeklyPlan(id!),
        onSuccess: (message) => {
            notification.success(message);
            refetch();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleConfirmPlan = () => {
        notification.question('¿Desea confirmar el plan?', 'Confirmar', 'Al confirmar el plan no se puede deshacer la acción', () => mutate());
    }

    if (isLoading) return <Loading />
    if (data && hoursPerLine && packingMaterialNecessity && rawMaterialNecessity) {
        const weekDates = getIsoWeekDates(data.week, data.year);
        const firstDay = monthFormatter.format(parseDateValue(weekDates[0]));
        const lastDay = monthFormatter.format(parseDateValue(weekDates[6]));
        const summary = buildDraftPlanSummary(hoursPerLine);

        return (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="min-w-0 flex-1 space-y-6">
                    <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)] xl:items-start">
                        <DraftWeeklyPlanSummaryCard
                            plan={data}
                            weekDates={weekDates}
                            today={getCurrentDate()}
                            firstDay={firstDay}
                            lastDay={lastDay}
                            summary={summary}
                            canConfirm={hasPermission('draft-weekly-plans.confirm')}
                            isPending={isPending}
                            onConfirm={handleConfirmPlan}
                        />

                        <section className="min-w-0 space-y-3">
                            <h2 className="text-[13px] font-semibold text-ink">Capacidad de líneas</h2>
                            <DataTableCard title="Horas por línea" data={hoursPerLine} labelHeader="Línea" valueHeader="Horas" />
                        </section>
                    </div>

                    <section className="space-y-3">
                        <h2 className="text-[13px] font-semibold text-ink">Necesidad de insumos</h2>
                        <div className="grid gap-6 2xl:grid-cols-2">
                            <DataTableCard title="Material de empaque" data={packingMaterialNecessity} labelHeader="Item" valueHeader="Cantidad" />
                            <DataTableCard title="Materia prima" data={rawMaterialNecessity} labelHeader="Item" valueHeader="Cantidad" />
                        </div>
                    </section>
                </div>

                {!data.confirmation_date && (
                    <div className="lg:sticky lg:top-0">
                        <DraftWeeklyPlanTasksSidebar />
                    </div>
                )}
            </div>
        )
    }
}
