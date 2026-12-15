import { useWatch, type Control } from "react-hook-form";
import { formatNumber } from "@/features/shared/shared";
import { grnBalance, type GrnRecordForm } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    control: Control<GrnRecordForm>;
}

export function GrnBalanceField({ control }: Props) {
    const [intake, applied] = useWatch({ control, name: ['intake_lbs', 'applied_raw_lbs'] });
    const balance = grnBalance(intake, applied);

    return (
        <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-700">Saldo</p>
            <p
                aria-live="polite"
                className={`rounded-lg border border-dashed border-line-strong bg-canvas px-3 py-2 font-mono text-sm tabular-nums ${balance === null ? 'text-ink-subtle' : balance < 0 ? 'text-[#a3402f]' : 'text-ink'}`}
            >
                {balance === null ? 'Peso ingreso − MP aplicada' : `${formatNumber(balance)} lbs`}
            </p>
        </div>
    )
}
