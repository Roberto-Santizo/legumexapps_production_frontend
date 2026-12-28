import { AlertTriangleIcon } from "lucide-react";

type Props = {
    warnings: string[];
}

export function WeeklyPlanTaskStatusWarnings({ warnings }: Props) {
    return (
        <div role="status">
            {warnings.length > 0 && (
                <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <AlertTriangleIcon className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <ul className="space-y-1 text-[13px] text-amber-900">
                        {warnings.map(warning => <li key={warning}>{warning}</li>)}
                    </ul>
                </div>
            )}
        </div>
    )
}
