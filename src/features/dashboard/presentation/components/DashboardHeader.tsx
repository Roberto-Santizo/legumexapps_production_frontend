import { CURRENT_WEEK_VALUE, DashboardWeekPicker, formatWeekSpan, formatWeekTitle, useDashboardWeeklyLineCompliance } from "@/features/dashboard/dashboard";

type Props = {
    weeklyPlanId: string;
    canView: boolean;
    onChange: (weeklyPlanId: string) => void;
};

export function DashboardHeader({ weeklyPlanId, canView, onChange }: Props) {
    const { data, error } = useDashboardWeeklyLineCompliance(weeklyPlanId);
    const isCurrentWeek = weeklyPlanId === CURRENT_WEEK_VALUE;
    const resolvedWeeklyPlanId = weeklyPlanId || (data ? `${data.weekly_plan_id}` : CURRENT_WEEK_VALUE);

    return (
        <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">
                    Operación de planta{isCurrentWeek ? ' · semana en curso' : ''}
                </p>
                <h1 className="mt-1 text-[22px] sm:text-[26px] font-semibold tracking-tight text-ink">
                    {data ? formatWeekTitle(data) : 'Semana actual'}
                </h1>
                <p className="mt-1 text-sm text-ink-muted">
                    {data && `${formatWeekSpan(data)} · avance del plan semanal`}
                    {!data && error && <span className="text-red-600" role="alert">{error.message || 'No se encontró el plan semanal.'}</span>}
                    {!data && !error && 'Avance del plan semanal'}
                </p>
            </div>

            {canView && <DashboardWeekPicker value={resolvedWeeklyPlanId} isCurrentWeek={isCurrentWeek} onChange={onChange} />}
        </header>
    );
}
