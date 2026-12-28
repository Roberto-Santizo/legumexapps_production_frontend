import { CheckCircle2 } from "lucide-react";
import { Can } from "@/features/shared/shared";
import { DraftPlanStatusTag, ExportDraftWeeklyPlanTasksButton, WeekDaysStrip, type DraftPlanSummaryItem, type DraftWeeklyPlan } from "@/features/draft-weekly-plans/draft-weekly-plans";

type Props = {
    plan: DraftWeeklyPlan;
    weekDates: string[];
    today: string;
    firstDay: string;
    lastDay: string;
    summary: DraftPlanSummaryItem[];
    canConfirm: boolean;
    isPending: boolean;
    onConfirm: () => void;
}

export function DraftWeeklyPlanSummaryCard({ plan, weekDates, today, firstDay, lastDay, summary, canConfirm, isPending, onConfirm }: Props) {
    const isConfirmed = !!plan.confirmation_date;

    return (
        <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
            <div className="space-y-2 bg-brand px-5 pb-5 pt-4">
                <p className="font-mono text-[12px] font-semibold tracking-wide text-white/80">{plan.year} · {firstDay} – {lastDay}</p>
                <h1 className="text-[24px] font-semibold tracking-tight text-white">Semana {plan.week}</h1>
            </div>

            <WeekDaysStrip dates={weekDates} today={today} />

            <dl className="divide-y divide-line px-5 text-[13px]">
                {summary.map(item => (
                    <div key={item.label} className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-ink-muted">{item.label}</dt>
                        <dd className="font-mono font-semibold tabular-nums text-ink">{item.value}</dd>
                    </div>
                ))}
            </dl>

            <div className="flex flex-col gap-3 border-t border-line bg-canvas/60 p-4">
                <div>
                    <DraftPlanStatusTag confirmed={isConfirmed} />
                </div>

                {isConfirmed && (
                    <p className="text-[12px] text-ink-muted">Confirmado el <span className="font-medium text-ink">{plan.confirmation_date}</span></p>
                )}

                {!isConfirmed && canConfirm && (
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isPending}
                        className="inline-flex h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-brand/40"
                    >
                        <CheckCircle2 className="size-4" />
                        {isPending ? 'Confirmando…' : 'Confirmar plan'}
                    </button>
                )}

                <Can permission="draft-weekly-plans.view">
                    <ExportDraftWeeklyPlanTasksButton plan={plan} />
                </Can>
            </div>
        </aside>
    )
}
