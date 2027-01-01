import { useWatch, type Control } from "react-hook-form";
import { appliedRawLbsHint, estimateGrnClosing, formatGrnLbs, formatGrnPercent, GrnAppliedRangeMeter, type GrnRecordForm } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    control: Control<GrnRecordForm>;
    usedLbs: number;
}

export function GrnClosingPreview({ control, usedLbs }: Props) {
    const [intake, applied, rejected] = useWatch({ control, name: ['intake_lbs', 'applied_raw_lbs', 'rejected_lbs'] });
    const estimate = estimateGrnClosing({ intake_lbs: intake, applied_raw_lbs: applied, rejected_lbs: rejected }, usedLbs);
    const hint = appliedRawLbsHint(intake, usedLbs);

    return (
        <section aria-labelledby="grn-closing-preview-title" className="space-y-4 rounded-xl border border-line bg-canvas/60 p-4">
            <h4 id="grn-closing-preview-title" className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">Cierre · vista previa</h4>

            {estimate.range
                ? <GrnAppliedRangeMeter range={estimate.range} description={hint} />
                : <p className="text-xs text-ink-muted">{hint}</p>}

            <dl aria-live="polite" className="grid grid-cols-2 gap-3 sm:grid-cols-3 border-t border-line pt-3 text-xs">
                <div>
                    <dt className="text-ink-subtle">Saldo</dt>
                    <dd className={`font-mono text-sm tabular-nums ${estimate.balance !== null && estimate.balance < 0 ? 'text-[#a3402f]' : 'text-ink'}`}>
                        {formatGrnLbs(estimate.balance)}
                    </dd>
                </div>
                <div>
                    <dt className="text-ink-subtle">Recuperación</dt>
                    <dd className="font-mono text-sm tabular-nums text-ink">{formatGrnPercent(estimate.recoveryPct)}</dd>
                </div>
                <div>
                    <dt className="text-ink-subtle">Rechazo</dt>
                    <dd className="font-mono text-sm tabular-nums text-ink">{formatGrnPercent(estimate.rejectionPct)}</dd>
                </div>
            </dl>
        </section>
    )
}
