import { PerformanceRecordsEmptyState, PerformanceRecordsSkeleton } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { GrnRecordDetail, grnRecordsCaption, useGrnRecords } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    weeklyPlanTaskId: string;
}

export function WeeklyPlanTaskGrnRecordsPanel({ weeklyPlanTaskId }: Props) {
    const { grnRecords, isLoading, error } = useGrnRecords(weeklyPlanTaskId);
    const ready = !isLoading && !error;

    return (
        <section className="space-y-3" aria-labelledby="task-grn-records-title">
            <div className="flex items-baseline justify-between gap-4">
                <h2 id="task-grn-records-title" className="text-sm font-semibold text-ink">GRN de materia prima</h2>
                {ready && grnRecords.length > 0 && (
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">{grnRecordsCaption(grnRecords)}</p>
                )}
            </div>

            {isLoading && <PerformanceRecordsSkeleton />}

            {error && (
                <p className="rounded-xl border border-line bg-surface px-5 py-10 text-center text-sm text-ink-muted">{error.message}</p>
            )}

            {ready && grnRecords.length === 0 && (
                <PerformanceRecordsEmptyState
                    title="Sin GRN registrados"
                    message="Los GRN que se registren al capturar productos aparecerán aquí."
                />
            )}

            {ready && grnRecords.length > 0 && (
                <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
                    {grnRecords.map(grnRecord => (
                        <GrnRecordDetail key={grnRecord.id} grnRecord={grnRecord} />
                    ))}
                </ul>
            )}
        </section>
    )
}
